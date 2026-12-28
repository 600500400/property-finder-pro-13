import { Link } from "expo-router";
import { SymbolView } from "expo-symbols";
import { useMemo, useState } from "react";
import { FlatList, Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { SegmentedControl } from "@/components/native";
import { Text } from "@/components/ui/Text";
import { readable } from "@/lib/layout";
import { HOUSE_VERDICT_LABEL, sampleListings, type SampleListing } from "@/lib/sample-listings";
import { symbolProps } from "@/lib/symbols";
import { space, useThemeColors } from "@/lib/theme";
import { formatKc, formatPercent, grossYield } from "@/lib/yield";

type Kind = "byty" | "domy";

export default function OffersScreen() {
  const insets = useSafeAreaInsets();
  const [kind, setKind] = useState<Kind>("byty");

  const offers = useMemo(() => {
    const rows = sampleListings.filter((l) => l.kind === kind);
    if (kind === "byty") {
      // Highest gross yield first, the same order the scanner's yield sort gives.
      rows.sort((a, b) => (grossYield(b.rentEstimate ?? null, b.price) ?? -1) - (grossYield(a.rentEstimate ?? null, a.price) ?? -1));
    }
    return rows;
  }, [kind]);

  return (
    <FlatList
      className="flex-1 bg-background"
      contentInsetAdjustmentBehavior="automatic"
      data={offers}
      keyExtractor={(item) => item.id}
      contentContainerStyle={{ ...readable, paddingBottom: insets.bottom + space.group }}
      ListHeaderComponent={
        <View className="gap-item px-margin pb-item pt-stack">
          <SegmentedControl<Kind>
            options={[
              { label: "Byty", value: "byty" },
              { label: "Domy", value: "domy" },
            ]}
            value={kind}
            onChange={setKind}
          />
          <Text className="text-[13px] leading-[18px] text-muted-foreground">
            {kind === "byty"
              ? "Ukázkové nabídky seřazené podle hrubého výnosu z nájmu. Nejde o skutečné inzeráty."
              : "Ukázkové nabídky se srovnáním ceny s realizovanými cenami ČSÚ. Nejde o skutečné inzeráty."}
          </Text>
        </View>
      }
      ItemSeparatorComponent={Separator}
      renderItem={({ item }) => <OfferRow offer={item} />}
    />
  );
}

function Separator() {
  // Starts at the text edge: 20 margin + 44 tile + 12 gap.
  return <View className="h-hairline bg-border" style={{ marginLeft: space.margin + 44 + space.item, marginRight: space.margin }} />;
}

function OfferRow({ offer }: { offer: SampleListing }) {
  const colors = useThemeColors();
  const y = offer.kind === "byty" ? grossYield(offer.rentEstimate ?? null, offer.price) : null;
  const headline = y != null ? formatPercent(y) : offer.verdict ? HOUSE_VERDICT_LABEL[offer.verdict] : "Bez údaje";
  const headlineLabel = offer.kind === "byty" ? "hrubý výnos" : "vůči ČSÚ";

  return (
    <Link href={{ pathname: "/listing/[id]", params: { id: offer.id } }} asChild>
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={`${offer.title}, ${offer.locality}, ${formatKc(offer.price)}, ${headlineLabel} ${headline}`}
        className="min-h-[72px] flex-row items-center gap-item px-margin py-item active:bg-secondary"
      >
        <View className="h-[44px] w-[44px] items-center justify-center rounded-control bg-secondary">
          <SymbolView
            {...(offer.kind === "byty" ? symbolProps("building.2", { android: "apartment" }) : symbolProps("house"))}
            size={22}
            tintColor={colors.foreground}
          />
        </View>
        <View className="flex-1 gap-[2px]">
          <Text className="text-[17px] font-semibold leading-[22px] text-foreground" numberOfLines={2}>
            {offer.title}
          </Text>
          <Text className="text-[15px] leading-[20px] text-muted-foreground" numberOfLines={1}>
            {offer.locality}
          </Text>
          <Text className="text-[15px] leading-[20px] text-foreground" style={{ fontVariant: ["tabular-nums"] }}>
            {formatKc(offer.price)}
          </Text>
        </View>
        <View className="items-end">
          <Text
            className={offer.kind === "byty" ? "text-[22px] font-bold leading-[28px] text-primary" : "text-[15px] font-semibold leading-[20px] text-foreground"}
            style={{ fontVariant: ["tabular-nums"] }}
          >
            {headline}
          </Text>
          <Text className="text-[13px] leading-[18px] text-muted-foreground">{headlineLabel}</Text>
        </View>
      </Pressable>
    </Link>
  );
}
