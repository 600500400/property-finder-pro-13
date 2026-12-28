import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Input } from "@/components/ui/Input";
import { Text } from "@/components/ui/Text";
import { readable } from "@/lib/layout";
import { HOUSE_VERDICT_LABEL, sampleListings, type SampleListing } from "@/lib/sample-listings";
import { space } from "@/lib/theme";
import { SMALL_SAMPLE, formatKc, formatNumber, formatPercent, grossYield, parseAmount, yieldInWords } from "@/lib/yield";

export default function ListingScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const offer = sampleListings.find((l) => l.id === id);

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <ScrollView
        className="flex-1 bg-background"
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ ...readable, paddingHorizontal: space.margin, paddingTop: space.stack, paddingBottom: insets.bottom + space.pause }}
      >
        {offer ? (
          <>
            <Text className="text-[22px] font-bold leading-[28px] text-foreground">{offer.title}</Text>
            <Text className="mt-inline text-[15px] leading-[20px] text-muted-foreground">
              {offer.locality} · {offer.portal} · ukázka
            </Text>
            {offer.kind === "byty" ? <FlatYield offer={offer} /> : <HouseRating offer={offer} />}
          </>
        ) : (
          <Text className="text-[17px] leading-[22px] text-foreground">Tuto nabídku se nepodařilo najít.</Text>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function FlatYield({ offer }: { offer: SampleListing }) {
  const [priceText, setPriceText] = useState(formatNumber(offer.price));
  const [rentText, setRentText] = useState(offer.rentEstimate != null ? formatNumber(offer.rentEstimate) : "");
  const price = parseAmount(priceText);
  const rent = parseAmount(rentText);
  const result = grossYield(rent, price);
  const words = yieldInWords(rent, price);
  const samples = offer.rentSamples ?? 0;
  const rentIsEstimate = rent != null && rent === offer.rentEstimate;

  return (
    <View>
      <View className="mt-group">
        <Text className="text-[15px] leading-[20px] text-muted-foreground">Hrubý výnos z nájmu</Text>
        <Text
          className={result != null ? "text-[64px] font-bold leading-[76px] text-primary" : "text-[64px] font-bold leading-[76px] text-muted-foreground"}
          style={{ fontVariant: ["tabular-nums"], letterSpacing: -1.5 }}
          accessibilityLabel={result != null ? `Hrubý výnos ${formatPercent(result)}` : "Hrubý výnos nelze spočítat"}
        >
          {result != null ? formatPercent(result) : "—"}
        </Text>
        <Text className="text-[15px] leading-[22px] text-foreground" style={{ fontVariant: ["tabular-nums"] }}>
          {words ?? "Doplňte kupní cenu a měsíční nájem. Bez nich výnos nepočítáme."}
        </Text>
        <Text className="mt-stack text-[13px] leading-[18px] text-muted-foreground">
          Před náklady vlastníka, neobsazeností, financováním a daní z příjmu.
        </Text>
      </View>

      <View className="mt-group gap-inset">
        <Field
          label="Kupní cena (Kč)"
          hint="Cena z inzerátu. Můžete ji upravit."
          value={priceText}
          onChangeText={setPriceText}
          onBlur={() => price != null && setPriceText(formatNumber(price))}
        />
        <Field
          label="Měsíční nájem (Kč)"
          hint={
            rentIsEstimate
              ? `Odhad: medián z ${samples} srovnatelných pronájmů v okolí${samples < SMALL_SAMPLE ? " · málo dat" : ""}.`
              : "Vaše hodnota."
          }
          value={rentText}
          onChangeText={setRentText}
          onBlur={() => rent != null && setRentText(formatNumber(rent))}
        />
      </View>

      <Facts offer={offer} />
    </View>
  );
}

function HouseRating({ offer }: { offer: SampleListing }) {
  return (
    <View>
      <View className="mt-group">
        <Text className="text-[15px] leading-[20px] text-muted-foreground">Cena vůči realizovaným cenám ČSÚ (2025)</Text>
        <Text className="mt-inline text-[34px] font-bold leading-[41px] text-foreground">
          {offer.verdict ? HOUSE_VERDICT_LABEL[offer.verdict] : "Bez údaje"}
        </Text>
        <Text className="mt-stack text-[13px] leading-[18px] text-muted-foreground">
          Slovní srovnání podle okresu, velikosti obce a velikosti domu. Procenta neuvádíme: ČSÚ počítá s obytnou
          plochou, portály s užitnou. Nástroj nabídky třídí, neoceňuje je.
        </Text>
      </View>
      <Facts offer={offer} />
    </View>
  );
}

function Field(props: { label: string; hint: string; value: string; onChangeText: (t: string) => void; onBlur: () => void }) {
  return (
    <View className="gap-stack">
      <Text className="text-[15px] font-semibold leading-[20px] text-foreground">{props.label}</Text>
      <Input
        accessibilityLabel={props.label}
        keyboardType="number-pad"
        value={props.value}
        onChangeText={props.onChangeText}
        onBlur={props.onBlur}
        className="text-[17px]"
        style={{ fontVariant: ["tabular-nums"] }}
      />
      <Text className="text-[13px] leading-[18px] text-muted-foreground">{props.hint}</Text>
    </View>
  );
}

function Facts({ offer }: { offer: SampleListing }) {
  const rows: [string, string][] = [
    ["Cena", formatKc(offer.price)],
    ["Plocha", `${formatNumber(offer.areaM2)} m²`],
    ["Cena za m²", formatKc(offer.price / offer.areaM2)],
  ];
  return (
    <View className="mt-group">
      {rows.map(([label, value], i) => (
        <View key={label}>
          {i > 0 ? <View className="h-hairline bg-border" /> : null}
          <View className="min-h-[44px] flex-row items-center justify-between gap-item">
            <Text className="text-[15px] leading-[20px] text-muted-foreground">{label}</Text>
            <Text className="text-[15px] leading-[20px] text-foreground" style={{ fontVariant: ["tabular-nums"] }}>
              {value}
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
}
