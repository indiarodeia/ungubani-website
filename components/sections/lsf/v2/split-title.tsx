/** First line plain, following lines in editorial italic. */
export function SplitTitle({ text }: { text: string }) {
  const [first, ...rest] = text.split("\n");
  return (
    <>
      <span>{first}</span>
      {rest.length > 0 && (
        <>
          {" "}
          <em>{rest.join(" ")}</em>
        </>
      )}
    </>
  );
}
