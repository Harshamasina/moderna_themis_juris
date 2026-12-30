// "Main — rest" is set on two lines, the rest in the accent italic.
const Title = ({ text }) => {
  const [main, rest] = text.split(' — ');
  if (!rest) return text;
  return (
    <>
      {main} <em>{rest}</em>
    </>
  );
};

export default Title;
