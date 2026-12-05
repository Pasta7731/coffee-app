import { Chip } from "@/components/ui";
import { formatPriceDelta } from "@/lib/format";
import { shared } from "@/theme/styles";
import { View } from "react-native";

type Choice<K extends string> = {
  value: K;
  label: string;
  priceDelta?: number;
};

type ChoiceGroupProps<K extends string> = {
  choices: Choice<K>[];
  value: K | null;
  onChange: (value: K) => void;
};

/** A row of chips for picking one option; shows the price change when there is one. */
export function ChoiceGroup<K extends string>({
  choices,
  value,
  onChange,
}: ChoiceGroupProps<K>) {
  return (
    <View style={shared.wrapRow}>
      {choices.map((choice) => (
        <Chip
          key={choice.value}
          label={[choice.label, formatPriceDelta(choice.priceDelta ?? 0)]
            .filter(Boolean)
            .join(" ")}
          selected={value === choice.value}
          onPress={() => onChange(choice.value)}
        />
      ))}
    </View>
  );
}
