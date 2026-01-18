export default function Challenge05_AppButton({ variant = "primary", disabled }) {
  return (
    <button disabled={disabled}>
      {variant}
    </button>
  );
}
