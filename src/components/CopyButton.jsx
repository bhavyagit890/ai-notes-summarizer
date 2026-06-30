function CopyButton({ summary }) {
  const handleCopy = () => {
    navigator.clipboard.writeText(summary);
    alert("Summary copied!");
  };

  return (
    <button onClick={handleCopy}>
      Copy Summary
    </button>
  );
}

export default CopyButton;