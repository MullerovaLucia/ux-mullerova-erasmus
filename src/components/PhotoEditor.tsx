import { useRef, useState } from "react";
import { Range } from "konsta/react";
import { PrimaryButton } from "./PrimaryButton";
import { TextButton } from "./SecondaryButton";
import { useLang } from "../state/Language";

// Výrez profilovej fotky: x, y = poloha v % (50 = stred), zoom = priblíženie (1 = bez priblíženia).
export type Crop = { x: number; y: number; zoom: number };

// Zobrazí fotku v krúžku podľa výrezu (použité v hornej lište aj v okne profilu).
export const CroppedPhoto = ({ src, crop, alt = "" }: { src: string; crop: Crop; alt?: string }) => (
  <img
    src={src}
    alt={alt}
    draggable={false}
    style={{
      objectPosition: `${crop.x}% ${crop.y}%`,
      transform: `scale(${crop.zoom})`,
      transformOrigin: `${crop.x}% ${crop.y}%`,
    }}
  />
);

const clamp = (v: number) => Math.min(100, Math.max(0, v));

// Úprava výrezu: fotku posúvaš myšou/prstom alebo šípkami, priblížiš posuvníkom.
export function PhotoEditor({
  src,
  initial,
  onSave,
  onCancel,
}: {
  src: string;
  initial: Crop;
  onSave: (crop: Crop) => void;
  onCancel: () => void;
}) {
  const { t } = useLang();
  const [crop, setCrop] = useState(initial);
  const drag = useRef<{ x: number; y: number; start: Crop } | null>(null);
  const SIZE = 180; // priemer krúžku v px

  const move = (dx: number, dy: number, start: Crop) =>
    // Posun myšou doprava = fotka ide doprava = vidno viac z ľavej časti (preto mínus).
    setCrop({
      ...start,
      x: clamp(start.x - (dx / SIZE) * (100 / start.zoom)),
      y: clamp(start.y - (dy / SIZE) * (100 / start.zoom)),
    });

  return (
    <div className="photo-editor">
      <div
        className="photo-crop"
        style={{ width: SIZE, height: SIZE }}
        tabIndex={0}
        role="img"
        aria-label={t("Výrez profilovej fotky. Posúvaj ťahaním alebo šípkami.", "Profile photo crop. Move it by dragging or with the arrow keys.")}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = { x: e.clientX, y: e.clientY, start: crop };
        }}
        onPointerMove={(e) => {
          if (drag.current) move(e.clientX - drag.current.x, e.clientY - drag.current.y, drag.current.start);
        }}
        onPointerUp={() => (drag.current = null)}
        onKeyDown={(e) => {
          const step = 10;
          const keys: Record<string, [number, number]> = {
            ArrowLeft: [step, 0],
            ArrowRight: [-step, 0],
            ArrowUp: [0, step],
            ArrowDown: [0, -step],
          };
          if (keys[e.key]) {
            e.preventDefault();
            move(keys[e.key][0], keys[e.key][1], crop);
          }
        }}
      >
        <CroppedPhoto src={src} crop={crop} />
      </div>
      <p className="photo-hint">{t("Potiahni fotku, aby bola tvár v strede.", "Drag the photo to centre your face.")}</p>
      <label className="photo-zoom">
        <span>{t("Priblíženie", "Zoom")}</span>
        <Range
          min={1}
          max={3}
          step={0.05}
          value={crop.zoom}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setCrop({ ...crop, zoom: Number(e.target.value) })
          }
        />
      </label>
      <div className="photo-editor-actions">
        <TextButton onClick={onCancel}>{t("Zrušiť", "Cancel")}</TextButton>
        <PrimaryButton onClick={() => onSave(crop)}>{t("Uložiť", "Save")}</PrimaryButton>
      </div>
    </div>
  );
}
