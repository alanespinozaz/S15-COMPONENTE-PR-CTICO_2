export default function Button({ children, onClick, full = true }) {
  return (
    <button
      onClick={onClick}
      className={`btn-primary ${full ? "w-full" : ""} mt-2`}
    >
      {children}
    </button>
  );
}
