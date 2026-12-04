import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppState, type UploadedDocument } from "../state/AppState";
import { requiredDocuments } from "../data/mockData";
import { Block, Card, List, ListItem } from "konsta/react";
import { PrimaryButton } from "../components/PrimaryButton";
import { SecondaryButton, TextButton } from "../components/SecondaryButton";
import { InfoTip } from "../components/InfoTip";
import { PageHero } from "../components/PageHero";
import { ApplicationSteps } from "../components/ApplicationSteps";
import { Icon } from "../components/Icon";
import { Modal } from "../components/Modal";
import { useLang } from "../state/Language";

// Vybraný súbor pred potvrdením. Pri chybe si pamätáme príponu (ext) a veľkosť nad limit (tooBigMb),
// hlášku poskladáme až pri zobrazení, aby sa dala ukázať v aktuálnom jazyku.
type PendingFile = UploadedDocument & {
  key: string;
  invalid?: boolean;
  ext?: string;
  tooBigMb?: number;
};
export function AttachmentsPage() {
  const nav = useNavigate();
  const { t } = useLang();
  const s = useAppState();
  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const [pending, setPending] = useState<PendingFile | null>(null);
  const [fileError, setFileError] = useState<PendingFile | null>(null);
  const uploaded = Object.keys(s.documents).length;
  const choose = (key: string, file?: File) => {
    if (!file) return;
    const ext = file.name.split(".").pop()?.toLowerCase() || "";
    const invalid = !["pdf", "jpg", "jpeg", "png"].includes(ext) || file.size > 5 * 1024 * 1024;
    setPending({
      key,
      name: file.name,
      size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
      invalid,
      ext,
      tooBigMb: file.size > 5 * 1024 * 1024 ? Math.round(file.size / 1024 / 1024) : undefined,
    });
  };
  const confirm = () => {
    if (!pending) return;
    if (pending.invalid) {
      setFileError(pending);
      setPending(null);
      return;
    }
    s.setDocuments({ ...s.documents, [pending.key]: { name: pending.name, size: pending.size } });
    setPending(null);
  };
  const missing = requiredDocuments.find((d) => !s.documents[d.id]);
  const errorMessage = (f: PendingFile) => {
    const allowed = ["pdf", "jpg", "jpeg", "png"].includes(f.ext ?? "");
    const parts = [
      !allowed && t(`formát .${f.ext} nie je povolený`, `the .${f.ext} format is not allowed`),
      f.tooBigMb && t(`súbor má ${f.tooBigMb} MB`, `the file is ${f.tooBigMb} MB`),
    ].filter(Boolean) as string[];
    const text = parts.join(t(" a ", " and "));
    return text.charAt(0).toUpperCase() + text.slice(1) + ".";
  };
  return (
    <>
      <PageHero
        back={{ to: "/prihlaska", label: t("Prihláška", "Application") }}
        aside={<ApplicationSteps current={2} />}
        title={t("Prílohy", "Attachments")}
        subtitle={
          <>
            {t("Súbory PDF, JPG alebo PNG, najviac 5 MB.", "PDF, JPG or PNG files, up to 5 MB.")}{" "}
            <span className="progress-label">
              {t(`Nahraté ${uploaded} z 5 povinných`, `${uploaded} of 5 required uploaded`)}
            </span>
          </>
        }
      />
      <div className="page content">
        <Card className="attachments" contentWrap={false}>
          <div className="section-head">
            <div>
              <h2>
                {t("Dokumenty", "Documents")}{" "}
                <InfoTip>
                  {t(
                    "Dokumenty musia byť celé, čitateľné a v podporovanom formáte.",
                    "Documents must be complete, readable and in a supported format.",
                  )}
                </InfoTip>
              </h2>
            </div>
            <b>{t(`${uploaded} z 5 nahraté`, `${uploaded} of 5 uploaded`)}</b>
          </div>
          {missing && (
            <Block strong inset className="form-error">
              <Icon name="info" /> {t("Chýba dokument", "Missing document")}:{" "}
              {t(missing.title, missing.en.title)}.
            </Block>
          )}
          <List strong inset dividers>
            {requiredDocuments.map((doc) => {
              const upload = s.documents[doc.id];
              const failed = fileError?.key === doc.id;
              return (
                <ListItem
                  key={doc.id}
                  className={`attachment-row ${failed ? "upload-error" : ""}`}
                  media={
                    <span
                      className={`icon-tile ${failed ? "red" : upload ? "green" : "orange"}`}
                      aria-hidden="true"
                    >
                      {failed ? (
                        <Icon name="info" />
                      ) : upload ? (
                        <Icon name="check" />
                      ) : (
                        <Icon name="doc" />
                      )}
                    </span>
                  }
                  title={t(doc.title, doc.en.title)}
                  text={
                    failed ? (
                      <>
                        <strong>
                          {t(
                            `Súbor ${fileError!.name} sa nenahral`,
                            `The file ${fileError!.name} was not uploaded`,
                          )}
                        </strong>
                        <br />
                        {errorMessage(fileError!)}{" "}
                        {t(
                          "Ulož ho ako PDF, JPG alebo PNG (max. 5 MB) a nahraj znova.",
                          "Save it as PDF, JPG or PNG (max. 5 MB) and upload it again.",
                        )}
                      </>
                    ) : upload ? (
                      `${upload.name} · ${upload.size}`
                    ) : (
                      t(doc.note, doc.en.note)
                    )
                  }
                  footer={
                    <span className="row-actions">
                      <input
                        ref={(node) => {
                          inputRefs.current[doc.id] = node;
                        }}
                        className="sr-only"
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        aria-label={`${t("Nahrať", "Upload")}: ${t(doc.title, doc.en.title)}`}
                        onChange={(e) => {
                          setFileError(null);
                          choose(doc.id, e.target.files?.[0]);
                        }}
                      />
                      {upload && !failed && <TextButton>{t("Stiahnuť", "Download")}</TextButton>}
                      {upload && !failed ? (
                        <TextButton onClick={() => inputRefs.current[doc.id]?.click()}>
                          {t("Zmeniť", "Change")}
                        </TextButton>
                      ) : (
                        <SecondaryButton onClick={() => inputRefs.current[doc.id]?.click()}>
                          {failed
                            ? t("Nahrať iný súbor", "Upload another file")
                            : t("Nahrať súbor", "Upload file")}
                        </SecondaryButton>
                      )}
                    </span>
                  }
                />
              );
            })}
          </List>
          <TextButton
            onClick={() =>
              setPending({
                key: "language",
                name: "certifikat.h",
                size: "12 MB",
                invalid: true,
                ext: "h",
                tooBigMb: 12,
              })
            }
          >
            {t("Vyskúšať problémový súbor certifikat.h", "Try the problem file certifikat.h")}
          </TextButton>
          <div className="form-actions">
            <PrimaryButton
              disabled={uploaded < 5}
              onClick={() => {
                if (uploaded === 5) nav("/prihlaska");
              }}
            >
              {t("Hotovo", "Done")}
            </PrimaryButton>
          </div>
        </Card>
      </div>
      {pending && (
        <Modal title={t("Náhľad súboru", "File preview")} onClose={() => setPending(null)}>
          <List strong inset>
            <ListItem
              media={
                <span className="icon-tile primary" aria-hidden="true">
                  <Icon name="doc" />
                </span>
              }
              title={pending.name}
              after={pending.size}
            />
          </List>
          <p className="preview-question">
            {t("Je dokument celý a čitateľný?", "Is the document complete and readable?")}
          </p>
          <div className="modal-actions">
            <SecondaryButton
              onClick={() => {
                const key = pending.key;
                setPending(null);
                setTimeout(() => inputRefs.current[key]?.click(), 0);
              }}
            >
              {t("Nahrať iný", "Upload another")}
            </SecondaryButton>
            <PrimaryButton onClick={confirm}>{t("Potvrdiť", "Confirm")}</PrimaryButton>
          </div>
        </Modal>
      )}
    </>
  );
}
