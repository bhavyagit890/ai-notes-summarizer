function SummaryBox({ summary }) {
  return (
   <div className="summary-box">
      <h2>Summary</h2>

      <pre
        style={{
          whiteSpace: "pre-wrap",
          fontFamily: "inherit",
        }}
      >
        {summary}
      </pre>
    </div>
  );
}

export default SummaryBox;