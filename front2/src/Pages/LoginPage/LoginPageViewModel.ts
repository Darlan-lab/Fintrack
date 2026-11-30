import { useNavigate } from "react-router-dom";
import { AuthService } from  "../../Services/Auth/AuthService"
import { toast } from "sonner";

type LoginFormData = {
    email: string;
    senha: string;
};


export function LoginPageViewModel(){

    const navigate = useNavigate();

    async function AutenticarUser(data: LoginFormData){
        try{
            const resposta = await AuthService.LoginUser(data)
  
            if (resposta) {
                toast.success("Login realizado com sucesso!", {
                    description: "Você será redirecionado para a sua Home."
                });

                setTimeout(() => {
                    navigate("/home");
                }, 2500);
            }
        }
        catch(error){
            console.error("Erro ao autenticar usuário:", error);
        }
    }

    return {
        AutenticarUser
    }
}