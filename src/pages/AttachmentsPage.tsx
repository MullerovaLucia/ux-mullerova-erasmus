import { useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAppState, type UploadedDocument } from "../state/AppState";
import { requiredDocuments } from "../data/mockData";
import { Card, List, ListItem } from "konsta/react";
import { PrimaryButton } from "../components/PrimaryButton";
import { SecondaryButton, TextButton } from "../components/SecondaryButton";
import { InfoTip } from "../components/InfoTip";
import { PageHero } from "../components/PageHero";
import { ApplicationSteps } from "../components/ApplicationSteps";
import { Icon } from "../components/Icon";
import { Modal } from "../components/Modal";
import { DocHelp, SampleContent } from "../components/DocHelp";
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
  const location = useLocation();
  // PS1 z Testovacieho režimu: hneď sa otvorí náhľad neplatného súboru certifikat.h (12 MB) pri jazykovom osvedčení.
  // Po „Áno, nahrať“ sa ukáže chyba – rovnako ako keby študent vybral zlý súbor sám.
  const [pending, setPending] = useState<PendingFile | null>(() =>
    (location.state as { ps1?: boolean } | null)?.ps1
      ? { key: "language", name: "certifikat.h", size: "12 MB", invalid: true, ext: "h", tooBigMb: 12 }
      : null,
  );
  const [fileError, setFileError] = useState<PendingFile | null>(null);
  // Otvorená ukážka (motivačný list / študijný plán).
  const [sample, setSample] = useState<"motivation" | null>(null);
  // Už nahratý dokument, ktorý si študent práve prezerá.
  const [viewing, setViewing] = useState<UploadedDocument | null>(null);
  const uploaded = Object.keys(s.documents).length;
  const choose = (key: string, file?: File) => {
    if (!file) return;
    const ext = file.name.split(".").pop()?.toLowerCase() || "";
    const invalid = !["pdf", "jpg", "jpeg", "png"].includes(ext) || file.size > 5 * 1024 * 1024;
    setPending({
      key,
      name: file.name,
      size:
        file.size < 1024 * 1024
          ? `${Math.max(1, Math.round(file.size / 1024))} kB`
          : `${(file.size / 1024 / 1024).toFixed(1).replace(".", ",")} MB`,
      // Dočasná adresa súboru v prehliadači – vďaka nej vieme ukázať náhľad (nič sa neodosiela na server).
      url: URL.createObjectURL(file),
      type: file.type,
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
      // chybový riadok môže byť nižšie na stránke – posunieme ho do zorného poľa
      setTimeout(() => document.querySelector(".upload-error")?.scrollIntoView({ behavior: "smooth", block: "center" }), 50);
      return;
    }
    s.setDocuments({
      ...s.documents,
      [pending.key]: { name: pending.name, size: pending.size, url: pending.url, type: pending.type },
    });
    setPending(null);
  };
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
        subtitle={t("Súbory PDF, JPG alebo PNG, najviac 5 MB.", "PDF, JPG or PNG files, up to 5 MB.")}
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
                  // Vzor / rada k dokumentu vpravo v riadku
                  after={!failed ? <DocHelp id={doc.id} onSample={setSample} /> : undefined}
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
                      <>
                        {t(doc.note, doc.en.note)}
                        {/* Na mobile je vzor/rada pod popisom (vpravo by zúžil názov dokumentu). */}
                        <span className="doc-help-inline">
                          <DocHelp id={doc.id} onSample={setSample} />
                        </span>
                      </>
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
                      {upload && !failed && (
                        <TextButton onClick={() => setViewing(upload)}>{t("Zobraziť", "View")}</TextButton>
                      )}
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
          {/* Hotovo je aktívne až po nahratí všetkých 5 dokumentov. Vedľa neho je tichá poznámka prečo
              (rovnako ako na stránke Prihláška pri „Skontrolovať a odoslať“). */}
          <div className="form-actions attach-actions">
            {uploaded < 5 && (
              <span className="actions-hint">
                {t(`Nahraj všetkých 5 dokumentov (zatiaľ ${uploaded}).`, `Upload all 5 documents (${uploaded} so far).`)}
              </span>
            )}
            <PrimaryButton disabled={uploaded < 5} onClick={() => nav("/prihlaska")}>
              {t("Hotovo", "Done")}
            </PrimaryButton>
          </div>
        </Card>
      </div>
      {sample && (
        <Modal
          title={t("Ukážka: motivačný list", "Example: motivation letter")}
          onClose={() => setSample(null)}
        >
          <SampleContent />
          <div className="modal-actions">
            <PrimaryButton onClick={() => setSample(null)}>{t("Zavrieť", "Close")}</PrimaryButton>
          </div>
        </Modal>
      )}
      {viewing && (
        <Modal title={viewing.name} onClose={() => setViewing(null)}>
          <FilePreview file={viewing} />
          <div className="modal-actions">
            <PrimaryButton onClick={() => setViewing(null)}>{t("Zavrieť", "Close")}</PrimaryButton>
          </div>
        </Modal>
      )}
      {pending && (
        <Modal title={t("Náhľad súboru", "File preview")} onClose={() => setPending(null)}>
          <FilePreview file={pending} />
          {/* Otázka a tlačidlá ostávajú prilepené dole v okne – vidno ich hneď, aj bez posúvania. */}
          <div className="preview-footer">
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
              {t("Nie, vybrať iný", "No, choose another")}
            </SecondaryButton>
            <PrimaryButton onClick={confirm}>{t("Áno, nahrať", "Yes, upload")}</PrimaryButton>
          </div>
          </div>
        </Modal>
      )}
    </>
  );
}

// Náhľad súboru: obrázok sa ukáže priamo, PDF vo vloženom prehliadači PDF.
// Pri inom formáte (alebo ak náhľad nie je k dispozícii) ostane len názov a veľkosť.
function FilePreview({ file }: { file: UploadedDocument & { invalid?: boolean } }) {
  const { t } = useLang();
  const isImage = file.type?.startsWith("image/");
  const isPdf = file.type === "application/pdf";
  return (
    <div className="file-preview">
      {file.url && !file.invalid && isImage && <img src={file.url} alt={t("Náhľad súboru", "File preview")} />}
      {file.url && !file.invalid && isPdf && (
        // #toolbar=0 … skryje lištu prehliadača PDF a stránku prispôsobí šírke (bez vodorovného posúvania).
        <iframe
          src={`${file.url}#toolbar=0&navpanes=0&view=FitH`}
          title={t("Náhľad súboru PDF", "PDF preview")}
        />
      )}
      <p className="file-preview-name">
        <Icon name="doc" size={18} />
        <span>{file.name}</span>
        <small>{file.size}</small>
      </p>
    </div>
  );
}
