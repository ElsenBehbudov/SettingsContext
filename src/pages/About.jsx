import { useSettings } from "../context/SettingsContext";

const About = () => {
  const { words } = useSettings();

  return <h2>{words.about}</h2>;
};

export default About;
