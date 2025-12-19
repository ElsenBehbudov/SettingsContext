import { useSettings } from "../context/SettingsContext";

const Home = () => {
  const { words } = useSettings();

  return (
    <>
      <h1>{words.title}</h1>
      <p>{words.description}</p>
    </>
  );
};

export default Home;
