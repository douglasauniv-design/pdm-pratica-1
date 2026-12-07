// Valores digitados no formulário (todo TextInput entrega texto)
export interface PetFormValues {
  petName: string;
  species: string;
  age: string;
  tutorEmail: string;
}

// Uma mensagem de erro opcional para cada campo
export interface PetFormErrors {
  petName?: string;
  species?: string;
  age?: string;
  tutorEmail?: string;
}

// Formato simples de e-mail: algo@algo.algo, sem espaços
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Valida os campos e devolve só os erros encontrados (objeto vazio = formulário válido)
export function validatePetForm(values: PetFormValues): PetFormErrors {
  const errors: PetFormErrors = {};

  if (values.petName.trim().length < 2) {
    errors.petName = "O nome precisa ter pelo menos 2 letras.";
  }

  if (values.species.trim().length === 0) {
    errors.species = "Informe a espécie do pet.";
  }

  // A idade chega como texto: precisa virar um número inteiro entre 0 e 30
  const ageNumber = Number(values.age);
  if (values.age.trim() === "" || !Number.isInteger(ageNumber) || ageNumber < 0 || ageNumber > 30) {
    errors.age = "Informe uma idade entre 0 e 30 anos.";
  }

  if (!EMAIL_PATTERN.test(values.tutorEmail.trim())) {
    errors.tutorEmail = "Informe um e-mail válido.";
  }

  return errors;
}
