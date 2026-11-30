import {NavBarView} from "../../Components/Layout/Navnar/NavBarView"
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup"
import { schemaRegister } from "../../Schemas/RegisterSchema";
import { styles } from "./RegisterPageStyles";
import { RegisterPageViewModel } from "./RegisterViewModel"

export function RegisterPageView(){

    const {
        CriarUser,
    } = RegisterPageViewModel()

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({ resolver: yupResolver(schemaRegister)})

    return( 
        <>  
            {/* BARRA DE NAVEGACAO */}
            <NavBarView/>

            {/* CORPO DA PAGINA */}
            <main className={styles.PAGE}>
                <div className={styles.CONTAINER}>
                    <section className={styles.CARD}>

                        {/* CABECALHO */}
                        <header className={styles.HEADER}>
                            <h1 className={styles.TITLE}>
                                Crie sua conta!
                            </h1>

                            <p className={styles.SUBTITLE}>
                                Comece a organizar sua vida financeira com o FinTrack.
                            </p>
                        </header>

                        {/* FORMULARIO */}
                        <form   className={styles.FORM} 
                                onSubmit={handleSubmit(CriarUser)}
                        >
                            
                            {/* CAMPO NOME */}
                            <div className={styles.FIELD}>
                                <label
                                    htmlFor="nome"
                                    className={styles.LABEL}
                                >
                                    Nome
                                </label>

                                <input 
                                    type="text" 
                                    id="nome"
                                    placeholder="Nome"
                                    className={styles.INPUT}
                                    {...register("nome", {required: true})}
                                />
                            
                                {/* ERRO CAMPO NOME */}
                                <span className={styles.ERROR}>{errors.nome?.message}</span>

                            </div>

                            {/* CAMPO CPF */}
                            <div className={styles.FIELD}>
                                <label
                                    htmlFor="cpf"
                                    className={styles.LABEL}
                                >
                                    CPF
                                </label>

                                <input 
                                    type="text" 
                                    id="cpf"
                                    placeholder="CPF"
                                    className={styles.INPUT}
                                    {...register("cpf", {required: true})}
                                />
                            
                                {/* ERRO CAMPO CPF */}
                                <span className={styles.ERROR}>{errors.cpf?.message}</span>

                            </div>


                            {/* CAMPO EMAIL */}
                            <div className={styles.FIELD}>
                                <label
                                    htmlFor="email"
                                    className={styles.LABEL}
                                >
                                    E-mail
                                </label>

                                <input 
                                    type="text" 
                                    id="email"
                                    placeholder="Email"
                                    className={styles.INPUT}
                                    {...register("email", {required: true})}
                                />
                            
                                {/* ERRO CAMPO EMAIL */}
                                <span className={styles.ERROR}>{errors.email?.message}</span>

                            </div>

                            {/* CAMPO SENHA */}
                            <div className={styles.FIELD}>
                                <label
                                    htmlFor="senha"
                                    className={styles.LABEL}
                                >
                                    Senha
                                </label>

                                <input
                                    id="senha"
                                    type="password"
                                    placeholder="Digite sua senha"
                                    className={styles.INPUT}
                                    {...register("senha", {required: true})}
                                />

                                <span className={styles.ERROR}>
                                    {errors.senha?.message}
                                </span>
                            </div>

                            <button 
                                type="submit"
                                className={styles.BUTTON}
                            >
                                Entrar
                            </button>
                        </form>
                    </section>
                </div>
            </main>
        </>
    )
}