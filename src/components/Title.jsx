// The accent part of a heading is set in blue italics.
const Title = ({ text, accent }) => (
  <>
    {text}
    {accent && (
      <>
        {' '}
        <em>{accent}</em>
      </>
    )}
  </>
);

export default Title;
