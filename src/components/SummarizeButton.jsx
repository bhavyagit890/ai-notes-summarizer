function SummarizeButton({onSummarize , loading }){
    return(
        <button onClick={onSummarize}
        disabled = {loading}>
           { loading? "Summarizing..." : "Summarize"}
        </button>
    );
}
export default SummarizeButton;