import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppState, type UploadedDocument } from "../state/AppState";
import { requiredDocuments } from "../data/mockData";
import { PrimaryButton } from "../components/PrimaryButton";
import { InfoTip } from "../components/InfoTip";
import { PageHero } from "../components/PageHero";
import { Icon } from "../components/Icon";
import { Modal } from "../components/Modal";

type PendingFile = UploadedDocument & { key: string; invalid?: boolean; message?: string };
export function AttachmentsPage() {
  const nav = useNavigate();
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
      message: invalid
        ? `Formát .${ext} nie je povolený${file.size > 5 * 1024 * 1024 ? ` a súbor má ${(file.size / 1024 / 1024).toFixed(0)} MB` : ""}.`
        : undefined,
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
  return (
    <>
      <PageHero
        back={{ to: "/prihlaska", label: "Späť na prihlášku" }}
        eyebrow="Časť 3 z 3"
        title="Prílohy"
        subtitle={
          <>
            Súbory PDF, JPG alebo PNG, najviac 5 MB.{" "}
            <span className="progress-label">Nahraté {uploaded} z 5 povinných</span>
          </>
        }
      />
      <div className="page content">
        <section className="card attachments">
          <div className="section-head">
            <div>
              <h2>
                Dokumenty <InfoTip>Dokumenty musia byť celé, čitateľné a v podporovanom formáte.</InfoTip>
              </h2>
            </div>
            <b>{uploaded} z 5 nahraté</b>
          </div>
          {missing && (
            <div className="form-error">
              <Icon name="info" /> Chýba dokument: {missing.title}.
            </div>
          )}
          <div className="grouped-list">
            {requiredDocuments.map((doc) => {
              const upload = s.documents[doc.id];
              const failed = fileError?.key === doc.id;
              return (
                <div className={`attachment-row ${failed ? "upload-error" : ""}`} key={doc.id}>
                  <span className={`icon-tile ${failed ? "red" : upload ? "green" : "orange"}`}>
                    {failed ? (
                      <Icon name="info" />
                    ) : upload ? (
                      <Icon name="check" />
                    ) : (
                      <Icon name="doc" />
                    )}
                  </span>
                  <span>
                    <b>{doc.title}</b>
                    {failed ? (
                      <>
                        <strong>Súbor {fileError!.name} sa nenahral</strong>
                        <small>
                          {fileError!.message} Ulož ho ako PDF, JPG alebo PNG (max. 5 MB) a nahraj
                          znova.
                        </small>
                      </>
                    ) : (
                      <small>{upload ? `${upload.name} · ${upload.size}` : doc.note}</small>
                    )}
                  </span>
                  <input
                    ref={(node) => {
                      inputRefs.current[doc.id] = node;
                    }}
                    className="sr-only"
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) => {
                      setFileError(null);
                      choose(doc.id, e.target.files?.[0]);
                    }}
                  />
                  {upload && !failed && <button className="text-link">Stiahnuť</button>}
                  <button
                    className={upload && !failed ? "text-link" : "secondary-button"}
                    onClick={() => inputRefs.current[doc.id]?.click()}
                  >
                    {failed ? "Nahrať iný súbor" : upload ? "Zmeniť" : "Nahrať súbor"}
                  </button>
                </div>
              );
            })}
          </div>
          <button
            className="text-link test-link"
            onClick={() =>
              setPending({
                key: "language",
                name: "certifikat.h",
                size: "12 MB",
                invalid: true,
                message: "Formát .h nie je povolený a súbor má 12 MB.",
              })
            }
          >
            Vyskúšať problémový súbor certifikat.h
          </button>
          <div className="form-actions">
            <PrimaryButton
              disabled={uploaded < 5}
              onClick={() => {
                if (uploaded === 5) nav("/prihlaska");
              }}
            >
              Hotovo
            </PrimaryButton>
          </div>
        </section>
      </div>
      {pending && (
        <Modal title="Náhľad súboru" onClose={() => setPending(null)}>
          <div className="file-preview">
            <span className="icon-tile blue">
              <Icon name="doc" />
            </span>
            <div>
              <b>{pending.name}</b>
              <span>{pending.size}</span>
            </div>
          </div>
          <p className="preview-question">Je dokument celý a čitateľný?</p>
          <div className="modal-actions">
            <button
              className="secondary-button"
              onClick={() => {
                const key = pending.key;
                setPending(null);
                setTimeout(() => inputRefs.current[key]?.click(), 0);
              }}
            >
              Nahrať iný
            </button>
            <PrimaryButton onClick={confirm}>Potvrdiť</PrimaryButton>
          </div>
        </Modal>
      )}
    </>
  );
}
