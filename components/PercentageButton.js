import { StyleSheet } from "react-native";
import TextButton from "./TextButton";

export default function PercentageButton(props) {

  return (
    <TextButton
      title={props.percentage + "%"} 
      buttonStyle={{
        backgroundColor: '#0c9319ff',
        color: 'white',
      }}
      onTab={props.onTab}
      />
  );
}