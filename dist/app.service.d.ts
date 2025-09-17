export declare class AppService {
    cadastrarUsuario(nome: string, email: string): Promise<{
        nome: string;
        email: string;
        id: number;
    }>;
}
