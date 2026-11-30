import axios from "axios";

type LoginUser = {
    email: string,
    senha: string
}

type RegisterUser = {
    nome: string,
    cpf: string,
    email: string,
    senha: string
}

export class AuthService {

    static async LoginUser(data: LoginUser ){
        try{
            const dados = await axios.post("http://localhost:3003/auth/login", data, { withCredentials: true})
            return dados;
        }
        catch(error){

        }
    }

    static async RegisterUser(data: RegisterUser){
        try{
            const dados = await axios.post("http://localhost:3003/usuarios/", data)
            return dados;
        }
        catch(error){

        }
    }

}