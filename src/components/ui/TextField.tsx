import { colors } from "@/theme/colors";
import { StyleSheet, Text, TextInput, TextInputProps, View } from "react-native";

type TextFieldProps = TextInputProps & {
  label: string;
  /** Shown in red under the input. */
  error?: string | null;
};

export function TextField({
  label,
  error,
  style,
  ...inputProps
}: TextFieldProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        placeholderTextColor={colors.milkTea}
        accessibilityLabel={label}
        style={[styles.input, error ? styles.inputError : null, style]}
        {...inputProps}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { marginBottom: 16 },
  label: { color: colors.muted, marginBottom: 7 },
  input: {
    backgroundColor: colors.paper,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 14,
    padding: 15,
    fontSize: 16,
    color: colors.ink,
  },
  inputError: { borderColor: colors.error },
  error: { color: colors.error, marginTop: 6, fontSize: 13 },
});
