import { useEffect, useState } from "react";
import { ActivityIndicator, Image, ScrollView, Switch, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import FormButton from "../../components/FormButton";
import FormInput from "../../components/FormInput";
import { PetFormErrors, validatePetForm } from "../../helpers/validation";
import styles from "./styles";

// Campos que o usuário já visitou: o erro de um campo só aparece depois disso
interface TouchedFields {
  petName: boolean;
  species: boolean;
  age: boolean;
  tutorEmail: boolean;
}

export default function PetRegisterScreen() {
  // Valores digitados em cada campo
  const [petName, setPetName] = useState<string>("");
  const [species, setSpecies] = useState<string>("");
  const [age, setAge] = useState<string>("");
  const [tutorEmail, setTutorEmail] = useState<string>("");
  const [vaccinated, setVaccinated] = useState<boolean>(false);

  // Erros atuais, campos visitados e liberação do botão de envio
  const [errors, setErrors] = useState<PetFormErrors>({});
  const [touched, setTouched] = useState<TouchedFields>({
    petName: false,
    species: false,
    age: false,
    tutorEmail: false,
  });
  const [isFormValid, setIsFormValid] = useState<boolean>(false);

  // Aviso exibido só nos primeiros 2 segundos
  const [showLoadedNotice, setShowLoadedNotice] = useState<boolean>(true);

  // Ciclo de vida: loading simulado na montagem, com limpeza do timeout
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setShowLoadedNotice(false);
    }, 2000);

    return () => clearTimeout(timeoutId);
  }, []);

  // Monitoramento: a cada mudança nos campos, recalcula os erros e libera ou bloqueia o botão
  useEffect(() => {
    const newErrors = validatePetForm({ petName, species, age, tutorEmail });
    setErrors(newErrors);
    setIsFormValid(Object.keys(newErrors).length === 0);
  }, [petName, species, age, tutorEmail]);

  // Marca o campo como visitado quando o usuário sai dele
  const markTouched = (field: keyof TouchedFields) => {
    setTouched({ ...touched, [field]: true });
  };

  // Submissão: log com os valores atuais de todos os campos, incluindo o Switch
  const handleSubmit = () => {
    console.log("onSubmit", {
      petName: petName.trim(),
      species: species.trim(),
      age: Number(age),
      tutorEmail: tutorEmail.trim(),
      vaccinated,
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {showLoadedNotice && (
          <View style={styles.notice}>
            <ActivityIndicator size="small" color="#4ade80" />
            <Text style={styles.noticeText}>Sistema Carregado...</Text>
          </View>
        )}

        <View style={styles.header}>
          <Image source={require("../../assets/pet-logo.png")} style={styles.logo} />
          <Text style={styles.title}>Cadastro de Pet</Text>
          <Text style={styles.subtitle}>Preencha os dados do seu companheiro</Text>
        </View>

        <View style={styles.card}>
          <FormInput
            label="Nome do pet"
            placeholder="Ex.: Thor"
            value={petName}
            onChangeText={setPetName}
            onBlur={() => markTouched("petName")}
            error={touched.petName ? errors.petName : undefined}
          />

          <FormInput
            label="Espécie"
            placeholder="Ex.: Cachorro"
            value={species}
            onChangeText={setSpecies}
            onBlur={() => markTouched("species")}
            error={touched.species ? errors.species : undefined}
          />

          <FormInput
            label="Idade (anos)"
            placeholder="Ex.: 3"
            keyboardType="number-pad"
            value={age}
            onChangeText={setAge}
            onBlur={() => markTouched("age")}
            error={touched.age ? errors.age : undefined}
          />

          <FormInput
            label="E-mail do tutor"
            placeholder="tutor@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            value={tutorEmail}
            onChangeText={setTutorEmail}
            onBlur={() => markTouched("tutorEmail")}
            error={touched.tutorEmail ? errors.tutorEmail : undefined}
          />

          <View style={styles.switchRow}>
            <View style={styles.switchTexts}>
              <Text style={styles.switchLabel}>Vacinação em dia</Text>
              <Text style={styles.switchHint}>
                {vaccinated ? "Sim, vacinas atualizadas" : "Não, ou não sei informar"}
              </Text>
            </View>
            <Switch
              value={vaccinated}
              onValueChange={setVaccinated}
              trackColor={{ false: "#334155", true: "#16a34a" }}
              thumbColor="#f8fafc"
            />
          </View>

          <FormButton title="Cadastrar pet" disabled={!isFormValid} onPress={handleSubmit} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
