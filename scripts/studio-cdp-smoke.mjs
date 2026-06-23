const targets = await fetch("http://127.0.0.1:9222/json/list").then((response) => response.json());
const target = targets.find(
  (item) => item.type === "page" && item.url.startsWith("http://localhost:3000/studio")
);

if (!target) {
  throw new Error("No Chrome tab found for http://localhost:3000/studio");
}

const socket = new WebSocket(target.webSocketDebuggerUrl);
let nextId = 1;
const pending = new Map();

socket.addEventListener("message", (event) => {
  const message = JSON.parse(event.data);
  if (!message.id || !pending.has(message.id)) {
    return;
  }

  const { resolve, reject } = pending.get(message.id);
  pending.delete(message.id);

  if (message.error) {
    reject(new Error(message.error.message));
  } else {
    resolve(message.result);
  }
});

function send(method, params = {}) {
  const id = nextId++;
  socket.send(JSON.stringify({ id, method, params }));
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
  });
}

await new Promise((resolve, reject) => {
  socket.addEventListener("open", resolve, { once: true });
  socket.addEventListener("error", reject, { once: true });
});

await send("Runtime.enable");

const expression = String.raw`
  (async () => {
    const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    async function waitFor(predicate, label, timeout = 30000) {
      const startedAt = Date.now();
      while (Date.now() - startedAt < timeout) {
        const result = predicate();
        if (result) return result;
        await sleep(250);
      }
      throw new Error(
        "Timed out waiting for " + label + "\n\nVisible text:\n" + document.body.innerText.slice(0, 3000)
      );
    }

    async function waitForText(text, timeout = 30000) {
      return waitFor(() => document.body?.innerText?.includes(text), "text: " + text, timeout);
    }

    function visible(element) {
      const rect = element.getBoundingClientRect();
      const style = getComputedStyle(element);
      return rect.width > 0 && rect.height > 0 && style.visibility !== "hidden" && style.display !== "none";
    }

    function textOf(element) {
      return (element.innerText || element.textContent || element.getAttribute("aria-label") || "").trim();
    }

    function visibleElements(selector, root = document) {
      return [...root.querySelectorAll(selector)].filter(visible);
    }

    function clickElement(element) {
      element.scrollIntoView({ block: "center", inline: "center" });
      element.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }));
      element.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
      element.dispatchEvent(new PointerEvent("pointerup", { bubbles: true }));
      element.dispatchEvent(new MouseEvent("mouseup", { bubbles: true }));
      element.click();
      return textOf(element);
    }

    function findByText(
      text,
      { root = document, exact = false, selector = "a,button,[role='button'],[data-ui]" } = {}
    ) {
      const candidates = visibleElements(selector, root)
        .filter((element) => {
          const currentText = textOf(element);
          return exact ? currentText === text : currentText.includes(text);
        })
        .sort((a, b) => {
          const aExact = textOf(a) === text ? 0 : 1;
          const bExact = textOf(b) === text ? 0 : 1;
          if (aExact !== bExact) return aExact - bExact;
          const aRect = a.getBoundingClientRect();
          const bRect = b.getBoundingClientRect();
          return aRect.width * aRect.height - bRect.width * bRect.height;
        });
      return candidates[0];
    }

    function clickByText(text, options) {
      const target = findByText(text, options);
      if (!target) throw new Error("Could not find clickable text: " + text);
      return clickElement(target);
    }

    function clickTestId(testId, index = 0) {
      const elements = visibleElements("[data-testid='" + testId + "']");
      const target = index < 0 ? elements[elements.length + index] : elements[index];
      if (!target) throw new Error("Could not find visible data-testid: " + testId);
      return clickElement(target);
    }

    async function clickEnabledTestId(testId, index = 0) {
      const target = await waitFor(
        () => {
          const elements = visibleElements("[data-testid='" + testId + "']").filter((element) => !element.disabled);
          return index < 0 ? elements[elements.length + index] : elements[index];
        },
        "enabled data-testid: " + testId,
        10000
      );
      return clickElement(target);
    }

    async function closeOverlays() {
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      await sleep(250);
    }

    async function resetToStructure() {
      history.pushState({}, "", "/studio");
      dispatchEvent(new PopStateEvent("popstate"));
      await waitForText("محتوى العيادة");
      await closeOverlays();
    }

    async function openCreateDialog() {
      await resetToStructure();
      await sleep(500);
      await clickEnabledTestId("new-document-button");
      return waitFor(
        () => {
          const dialog = document.querySelector("#create-new-document-dialog");
          if (dialog && visible(dialog)) return dialog;
          const option = visibleElements("[data-testid^='create-new-']").find((element) =>
            ["الخدمات", "الشهادات", "آراء المرضى", "الأسئلة الشائعة", "المقالات"].some((label) => textOf(element).includes(label))
          );
          if (option) {
            return option.closest("[data-ui]") || option.parentElement || document;
          }
          return null;
        },
        "create document options",
        10000
      );
    }

    function createOptionTestIds() {
      return visibleElements("[data-testid^='create-new-']").map((element) => ({
        testId: element.getAttribute("data-testid"),
        text: textOf(element)
      }));
    }

    async function createDocumentFromMenu(title) {
      await openCreateDialog();
      const option = await waitFor(
        () => visibleElements("[data-testid^='create-new-']").find((element) => textOf(element) === title),
        "create option: " + title,
        10000
      );
      clickElement(option);
      await waitForText(title);
    }

    async function clickPublishForValidation() {
      const publishButton = await waitFor(
        () =>
          visibleElements("button").find((button) => {
            const label = textOf(button);
            const aria = button.getAttribute("aria-label") || "";
            return /publish/i.test(label) || /publish/i.test(aria) || label.includes("نشر") || aria.includes("نشر");
          }),
        "publish button",
        20000
      );
      clickElement(publishButton);
      await sleep(1000);
    }

    function visiblePublishButton() {
      return visibleElements("button").find((button) => {
        const label = textOf(button);
        const aria = button.getAttribute("aria-label") || "";
        return /publish/i.test(label) || /publish/i.test(aria) || label.includes("نشر") || aria.includes("نشر");
      });
    }

    async function collectOpenMenuText() {
      clickTestId("pane-context-menu-button", -1);
      await waitFor(
        () => visibleElements("[role='menu'], [data-ui='Menu']").find((element) => textOf(element)),
        "open pane context menu",
        10000
      );
      const menuText = visibleElements("[role='menu'], [data-ui='Menu']")
        .map(textOf)
        .filter(Boolean)
        .join("\n");
      await closeOverlays();
      return menuText;
    }

    function assertTextIncludes(label, text, expected) {
      if (!text.includes(expected)) throw new Error(label + " missing expected text: " + expected + "\n\nActual:\n" + text);
    }

    function assertTextExcludes(label, text, forbidden) {
      if (text.includes(forbidden)) throw new Error(label + " unexpectedly includes text: " + forbidden + "\n\nActual:\n" + text);
    }

    async function selectFieldGroup(fieldGroup) {
      const fieldsAreVisible = () => fieldGroup.fields.every((field) => document.body.innerText.includes(field));
      if (fieldsAreVisible()) return;

      const label = await waitFor(
        () =>
          findByText(fieldGroup.title, {
            exact: true,
            selector: "button,[role='tab'],[role='button'],[data-ui],span,div"
          }),
        "field group: " + fieldGroup.title,
        10000
      );
      const control = label.closest("button,[role='tab'],[role='button']") || label;
      clickElement(control);
      await waitFor(fieldsAreVisible, "fields in group: " + fieldGroup.title, 10000);
    }

    function editableTextFields() {
      return visibleElements("input,textarea").filter((element) => {
        const type = element.getAttribute("type") || "";
        const testId = element.getAttribute("data-testid") || "";
        const aria = element.getAttribute("aria-label") || "";
        return (
          !element.disabled &&
          !element.readOnly &&
          type !== "search" &&
          aria !== "Search list" &&
          testId !== "new-document-button-search-input"
        );
      });
    }

    async function setVisibleTextField(value, index = 0) {
      const input = await waitFor(
        () => editableTextFields()[index],
        "editable text field " + index,
        10000
      );

      input.focus();
      const valueSetter = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(input), "value")?.set;
      if (valueSetter) {
        valueSetter.call(input, value);
      } else {
        input.value = value;
      }
      input.dispatchEvent(new InputEvent("input", { bubbles: true, data: value, inputType: "insertText" }));
      input.dispatchEvent(new Event("change", { bubbles: true }));
      input.blur();
      await sleep(500);
    }

    async function dirtyDocumentButKeepFirstRequiredEmpty(fieldGroup, dirtyFieldIndex) {
      await selectFieldGroup(fieldGroup);
      await setVisibleTextField("اختبار مؤقت", dirtyFieldIndex);
      await setVisibleTextField("اختبار مطلوب مؤقت", 0);
      await setVisibleTextField("", 0);
      await sleep(750);
    }

    async function openValidationPanel() {
      const validationButton = await waitFor(
        () =>
          visibleElements("button").find((button) => {
            const label = textOf(button);
            const aria = button.getAttribute("aria-label") || "";
            return label === "Validation" || aria === "Validation";
          }),
        "Validation button",
        10000
      );
      clickElement(validationButton);
      await sleep(750);
    }

    async function triggerValidation() {
      const publishButton = visiblePublishButton();
      if (publishButton && !publishButton.disabled && publishButton.getAttribute("aria-disabled") !== "true") {
        clickElement(publishButton);
        await sleep(1250);
        return;
      }

      const validationButton = visibleElements("button").find((button) => {
        const label = textOf(button);
        const aria = button.getAttribute("aria-label") || "";
        return label === "Validation" || aria === "Validation";
      });
      if (validationButton) {
        clickElement(validationButton);
        await sleep(750);
        return;
      }

      const actionMenu = visibleElements("button").find((button) => button.getAttribute("data-testid") === "action-menu-button");
      if (actionMenu) {
        clickElement(actionMenu);
        await sleep(500);
      }
    }

    function currentDocumentId() {
      const match = decodeURIComponent(location.href).match(/structure\/[^;]+;([^,%?]+)/);
      if (!match) throw new Error("Could not parse document id from URL: " + location.href);
      return match[1];
    }

    await waitForText("محتوى العيادة");

    const singletonEditors = [
      { type: "siteSettings", nav: "إعدادات الموقع", field: "اسم الموقع" },
      { type: "doctor", nav: "بيانات الطبيب", field: "الاسم" },
      { type: "clinicSettings", nav: "بيانات العيادة", field: "اسم العيادة" }
    ];

    const opened = [];
    for (const editor of singletonEditors) {
      await resetToStructure();
      const clicked = clickByText(editor.nav, { exact: true });
      await waitForText(editor.field);
      const actionMenuText = await collectOpenMenuText();
      ["Duplicate", "Delete", "Unpublish", "تكرار", "حذف", "إلغاء النشر"].forEach((label) =>
        assertTextExcludes(editor.nav + " action menu", actionMenuText, label)
      );
      opened.push({ ...editor, clicked, url: location.href, actionMenuText });
    }

    const repeatableDocuments = [
      {
        type: "service",
        nav: "الخدمات",
        createTitle: "الخدمات",
        fieldGroups: [
          { title: "المعلومات الأساسية", fields: ["اسم الخدمة", "الرابط", "ملخص"] },
          { title: "الظهور في الموقع", fields: ["نمط السعر", "منشور"] }
        ],
        dirtyFieldIndex: 2,
        validation: "اسم الخدمة مطلوب."
      },
      {
        type: "certificate",
        nav: "الشهادات",
        createTitle: "الشهادات",
        fieldGroups: [
          { title: "المعلومات الأساسية", fields: ["العنوان"] },
          { title: "الصور", fields: ["صورة الشهادة", "ملف PDF اختياري", "وصف الصورة"] },
          { title: "الظهور في الموقع", fields: ["منشورة"] }
        ],
        dirtyFieldIndex: 1,
        validation: "عنوان الشهادة مطلوب."
      },
      {
        type: "testimonial",
        nav: "آراء المرضى",
        createTitle: "آراء المرضى",
        fieldGroups: [
          { title: "المعلومات الأساسية", fields: ["الاسم المعروض", "نص التقييم", "التقييم", "لا تضف تشخيصاً"] },
          { title: "الظهور في الموقع", fields: ["منشور"] }
        ],
        dirtyFieldIndex: 1,
        validation: "الاسم المعروض مطلوب."
      },
      {
        type: "faq",
        nav: "الأسئلة الشائعة",
        createTitle: "الأسئلة الشائعة",
        fieldGroups: [
          { title: "المعلومات الأساسية", fields: ["السؤال", "الإجابة", "التصنيف"] },
          { title: "الظهور في الموقع", fields: ["منشور"] }
        ],
        dirtyFieldIndex: 1,
        validation: "السؤال مطلوب."
      },
      {
        type: "article",
        nav: "المقالات",
        createTitle: "المقالات",
        fieldGroups: [
          { title: "المعلومات الأساسية", fields: ["العنوان", "الرابط", "الملخص"] },
          { title: "الظهور في الموقع", fields: ["منشور"] },
          { title: "الإعدادات المتقدمة", fields: ["المصادر"] }
        ],
        dirtyFieldIndex: 2,
        validation: "عنوان المقال مطلوب."
      }
    ];

    await openCreateDialog();
    const createOptions = createOptionTestIds();
    const createOptionText = createOptions.map((option) => option.text).join("\n");
    const createOptionIds = createOptions.map((option) => option.testId);
    ["create-new-siteSettings", "create-new-doctor", "create-new-clinicSettings"].forEach((testId) => {
      if (createOptionIds.includes(testId)) throw new Error("create menu unexpectedly includes singleton test id: " + testId);
    });
    ["إعدادات الموقع", "بيانات الطبيب", "بيانات العيادة"].forEach((title) =>
      assertTextExcludes("create menu options", createOptionText, title)
    );
    repeatableDocuments.forEach((doc) => {
      const expectedTestId = "create-new-" + doc.type;
      if (!createOptionIds.includes(expectedTestId)) {
        throw new Error("create menu missing repeatable test id: " + expectedTestId + "\n\nActual:\n" + JSON.stringify(createOptions, null, 2));
      }
      assertTextIncludes("create menu options", createOptionText, doc.createTitle);
    });
    await closeOverlays();

    const repeatables = [];
    for (const doc of repeatableDocuments) {
      await resetToStructure();
      clickByText(doc.nav, { exact: true });
      await waitForText(doc.nav);
      const listUrl = location.href;

      await createDocumentFromMenu(doc.createTitle);
      const visibleFields = [];
      for (const fieldGroup of doc.fieldGroups) {
        await selectFieldGroup(fieldGroup);
        for (const field of fieldGroup.fields) {
          await waitForText(field);
          visibleFields.push(field);
        }
      }
      await dirtyDocumentButKeepFirstRequiredEmpty(doc.fieldGroups[0], doc.dirtyFieldIndex);
      await triggerValidation();
      await waitForText(doc.validation);
      const documentId = currentDocumentId();
      repeatables.push({
        type: doc.type,
        nav: doc.nav,
        listUrl,
        createUrl: location.href,
        documentId,
        visibleFields,
        validation: doc.validation
      });
    }

    const bodyText = document.body.innerText;
    return {
      title: document.title,
      url: location.href,
      opened,
      createMenu: {
        includesRepeatables: repeatableDocuments.map((doc) => doc.createTitle),
        excludesSingletons: ["إعدادات الموقع", "بيانات الطبيب", "بيانات العيادة"]
      },
      repeatables,
      cleanupDraftIds: repeatables.map((doc) => "drafts." + doc.documentId),
      hasCreateProviderScreen: bodyText.includes("Choose login provider"),
      hasStructureTitle: bodyText.includes("محتوى العيادة")
    };
  })()
`;

const result = await send("Runtime.evaluate", {
  expression,
  awaitPromise: true,
  returnByValue: true
});

socket.close();

if (result.exceptionDetails) {
  throw new Error(
    result.exceptionDetails.exception?.description || "Studio smoke evaluation failed"
  );
}

console.log(JSON.stringify(result.result.value, null, 2));
