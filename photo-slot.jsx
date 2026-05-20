/* global React */
/* PhotoSlot — annotated placeholder that tells the user exactly what photo goes where.
   Replace by passing src="..." once real imagery exists. */
function PhotoSlot({
  id,           // e.g. "IMG·H01"
  what,         // e.g. ["Werkstatt-", <em>Aufnahme</em>] or "Werkstatt-Aufnahme"
  note,         // long form description of what's in the photo
  ratio,        // e.g. "3:4", "4:3", "16:9"
  px,           // suggested px e.g. "1200×1600"
  orientation,  // "vertikal" | "horizontal" | "quadratisch"
  treatment,    // "Farbe, warm" | "Schwarzweiß" | "Drohne" etc.
  onDark,
  src,          // when present, render the actual image
  alt,
  style,
  className = "",
}) {
  const ratioCss = ratio ? ratio.replace("×", "/").replace(":", "/") : undefined;

  if (src) {
    return <img src={src} alt={alt || ""} className={className} style={{ aspectRatio: ratioCss, objectFit: "cover", ...style }} />;
  }

  return (
    <div className={`ph-frame ${onDark ? "on-dark" : ""} ${className}`}
         style={{ aspectRatio: ratioCss, ...style }}>
      <div className="ph-cross" />
      <div className="corners" />
      <div className="ph-top">
        <span className="ph-id">{id}</span>
        <span>{orientation || "—"} · {ratio || "—"}</span>
      </div>
      <div className="ph-body">
        <div className="what">{what}</div>
        {note && <div className="note">↳ {note}</div>}
      </div>
      <div className="ph-bottom">
        <span>{px || "—"}</span>
        <span>{treatment || "FARBE · NATÜRLICH"}</span>
      </div>
    </div>
  );
}

window.PhotoSlot = PhotoSlot;
