import { createOrReplace, defineMigration, del } from "@sanity/migrate";
import type { SanityDocument } from "@sanity/types";

const singletonTypes = ["siteSettings", "doctor", "clinicSettings"] as const;

type SingletonType = (typeof singletonTypes)[number];
type SingletonDocument = SanityDocument & { _type: SingletonType };
type SingletonMigrationDocument = Record<string, unknown> & {
  _id: SingletonType;
  _type: SingletonType;
};

function isDraft(id: string) {
  return id.startsWith("drafts.");
}

function safeIdPart(value: string) {
  return value.replace(/[^a-zA-Z0-9._-]/g, "-");
}

function backupDocument(doc: SingletonDocument) {
  return {
    _id: `singletonBackup.${doc._type}.${safeIdPart(doc._id)}.${safeIdPart(doc._rev)}`,
    _type: "singletonBackup",
    sourceType: doc._type,
    sourceId: doc._id,
    sourceRev: doc._rev,
    sourceUpdatedAt: doc._updatedAt,
    snapshotJson: JSON.stringify(doc)
  };
}

function stableDocumentFrom(
  source: SingletonDocument,
  stableId: SingletonType
): SingletonMigrationDocument {
  const { _createdAt, _id, _rev, _updatedAt, ...fields } = source;
  return {
    ...fields,
    _id: stableId,
    _type: stableId
  };
}

export default defineMigration({
  title: "Create stable singleton document IDs for clinic globals",
  documentTypes: [...singletonTypes],
  async *migrate(documents) {
    const docs: SingletonDocument[] = [];
    for await (const doc of documents()) {
      docs.push(doc as SingletonDocument);
    }

    docs.sort((a, b) => {
      if (a._type !== b._type) return a._type.localeCompare(b._type);
      return (b._updatedAt || "").localeCompare(a._updatedAt || "");
    });

    for (const doc of docs) {
      yield createOrReplace(backupDocument(doc));
    }

    for (const type of singletonTypes) {
      const docsOfType = docs.filter((doc) => doc._type === type);
      const publishedDocs = docsOfType.filter((doc) => !isDraft(doc._id));
      const stableDoc = publishedDocs.find((doc) => doc._id === type);
      const sourceDoc = stableDoc || publishedDocs[0];

      if (sourceDoc && !stableDoc) {
        yield createOrReplace(stableDocumentFrom(sourceDoc, type));
      }

      const stableExistsAfterMigration = Boolean(stableDoc || sourceDoc);
      if (!stableExistsAfterMigration) {
        continue;
      }

      for (const oldDoc of publishedDocs) {
        if (oldDoc._id !== type) {
          yield del(oldDoc._id);
        }
      }
    }
  }
});
