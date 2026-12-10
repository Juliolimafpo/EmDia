import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Plus } from "lucide-react-native";
import { colors } from "../theme/colors";
import MedicineCard from "../components/medicineCard";

export default function Remedio() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Remédios</Text>
          <Text style={styles.subtitle}>Hoje · 1 de 3 tomados</Text>
        </View>

        <View style={styles.cards}>
          <MedicineCard
            variant="taken"
            name="Vitamina D"
            dose="1.000 UI · 1 cápsula"
            time="08:00"
            onTake={() => {}}
          />

          <MedicineCard
            variant="pending"
            name="Losartana"
            dose="50 mg · 1 comprimido"
            time="14:00"
            onTake={() => {}}
          />

          <MedicineCard
            variant="pending"
            name="Metformina"
            dose="500 mg · 1 comprimido"
            time="20:00"
            onTake={() => {}}
          />
        </View>

        <Pressable style={styles.addButton}>
          <Plus size={20} color={colors.primary} />
          <Text style={styles.addButtonText}>Adicionar remédio</Text>
        </Pressable>

        <Text style={styles.note}>
          Dados fictícios. O EmDia não recomenda remédios ou doses; apenas
          registra o que você informa.
        </Text>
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
    paddingTop: 12,
    paddingHorizontal: 24,
    paddingBottom: 24,
    gap: 12,
  },

  header: {
    gap: 5,
    marginBottom: 4,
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

  cards: {
    gap: 10,
  },

  addButton: {
    height: 44,
    borderRadius: 12,
    backgroundColor: colors.waterLight,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 2,
  },

  addButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.primary,
  },

  note: {
    fontSize: 12,
    lineHeight: 17,
    color: colors.textSecondary,
    marginTop: 2,
  },
});
