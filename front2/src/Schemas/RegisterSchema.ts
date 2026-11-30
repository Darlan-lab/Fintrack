import * as yup from "yup";

export const schemaRegister = yup.object({

    nome: yup
        .string()
        .min(3, "O nome deve ter mais do que 3 caracteres")
        .max(50, "O nome deve ter menos do que 50 caracteres")
        .required("Nome obrigatório"),

    cpf: yup
        .string()
        .length(11, "O CPF deve possuir 11 caracteres, sem pontos")
        .required("CPF obrigatório"),

    email: yup
        .string()
        .email("E-mail inválido")
        .required("E-mail obrigatório"),

    senha: yup
        .string()
        .min(7, "A senha deve possuir no mínimo 7 caracteres")
        .matches(/[A-Z]/, "A senha deve possuir uma letra maiúscula")
        .matches(/[a-z]/, "A senha deve possuir uma letra minúscula")
        .matches(/[0-9]/, "A senha deve possuir um número")
        .matches(/[^A-Za-z0-9]/, "A senha deve possuir um caractere especial")
        .required("Senha obrigatória")

});
