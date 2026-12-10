import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Droplet } from "lucide-react-native";
import { colors } from "../theme/colors";
import { useWater } from "../context/WaterContext";

const OPCOES = [200, 300, 500];

export default function Agua() {
  const { registros, consumido, meta, ultimoVolume, selecionarVolume } =
    useWater();

  const porcentagem = Math.min(Math.round((consumido / meta) * 100), 100);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Água</Text>
          <Text style={styles.subtitle}>Sua hidratação, no seu ritmo.</Text>
        </View>

        <View style={styles.summary}>
          <Text style={styles.total}>
            {consumido.toLocaleString("pt-BR")} ml
          </Text>

          <Text style={styles.goal}>de {meta.toLocaleString("pt-BR")} ml</Text>

          <Text style={styles.percent}>{porcentagem}% da meta</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Registrar água</Text>

          <View style={styles.chips}>
            {OPCOES.map((ml) => (
              <Pressable
                key={ml}
                onPress={() => selecionarVolume(ml)}
                style={({ pressed }) => [
                  styles.chip,
                  ultimoVolume === ml && styles.chipSelected,
                  pressed && styles.chipPressed,
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    ultimoVolume === ml && styles.chipTextSelected,
                  ]}
                >
                  {ml} ml
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.historyHeader}>
            <Text style={styles.sectionTitle}>Histórico de hoje</Text>
            <Text style={styles.count}>{registros.length} registros</Text>
          </View>

          {registros.map((r) => (
            <View key={r.id} style={styles.row}>
              <View style={styles.iconBox}>
                <Droplet size={20} color={colors.water} />
              </View>

              <Text style={styles.rowMl}>{r.ml} ml</Text>

              <Text style={styles.rowHora}>{r.hora}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F9FB",
  },

  content: {
    padding: 24,
    gap: 28,
  },

  header: {
    gap: 5,
  },

  title: {
    fontSize: 28,
    fontWeight: "600",
    color: colors.text,
  },

  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
  },

  summary: {
    gap: 5,
  },

  total: {
    fontSize: 30,
    fontWeight: "600",
    color: colors.water,
  },

  goal: {
    fontSize: 14,
    color: colors.textSecondary,
  },

  percent: {
    fontSize: 14,
    color: colors.textSecondary,
  },

  section: {
    gap: 12,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text,
  },

  chips: {
    flexDirection: "row",
    gap: 8,
  },

  chip: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    backgroundColor: colors.waterLight,
    alignItems: "center",
    justifyContent: "center",
  },

  chipSelected: {
    backgroundColor: colors.water,
  },

  chipPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.97 }],
  },

  chipText: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.water,
  },

  chipTextSelected: {
    color: "#FFFFFF",
  },

  historyHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  count: {
    fontSize: 13,
    color: colors.textSecondary,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 10,
  },

  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.waterLight,
    alignItems: "center",
    justifyContent: "center",
  },

  rowMl: {
    flex: 1,
    fontSize: 15,
    fontWeight: "600",
    color: colors.text,
  },

  rowHora: {
    fontSize: 14,
    color: colors.textSecondary,
  },
});
