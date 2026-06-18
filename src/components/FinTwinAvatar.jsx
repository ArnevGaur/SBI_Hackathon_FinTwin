export default function FinTwinAvatar({ size = 40 }) {
  return (
    <div
      className="fintwin-avatar"
      style={{
        width: size,
        height: size,
        minWidth: size,
        fontSize: size * 0.35,
      }}
    >
      <span>FT</span>
    </div>
  );
}
