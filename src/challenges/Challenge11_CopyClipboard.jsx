export default function Challenge11_CopyClipboard() {
  return (
    <button onClick={() => navigator.clipboard.writeText("Copied!")}>
      Copy
    </button>
  );
}
