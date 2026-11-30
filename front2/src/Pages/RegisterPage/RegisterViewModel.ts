import { useNavigate } from "react-router-dom";
import { AuthService } from "../../Services/Auth/AuthService";
import { toast } from "sonner";

type RegisterFormData = {
    nome: string;
    email: string;
    cpf: string;
    senha: string;
};

export function RegisterPageViewModel(){

    const navigate = useNavigate();

    async function CriarUser(data:RegisterFormData) {
        try{
            const resposta = await AuthService.RegisterUser(data)
            if (resposta) {
                toast.success("Cadastro realizado com sucesso!", {
                    description: "Você será redirecionado para o login."
                });

                setTimeout(() => {
                    navigate("/login");
                }, 2500);
            }
        }
        catch(error){
            console.log("Erro ao criar usuario", error);
        }
    }

    return {
        CriarUser
    }
}

