class Livro {
    titulo: string;
    autor: string;
    disponivel: boolean;

    constructor(titulo: string, autor: string, disponivel: boolean = true) {
        this.titulo = titulo;
        this.autor = autor;
        this.disponivel = disponivel;
    }
}

class Biblioteca {
    nome: string;
    livros: Livro[] = [];

    constructor(nome: string) {
        this.nome = nome;
    }

    private async delay(ms: number) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    adicionarLivro(livro: Livro) {
        this.livros.push(livro);
        console.log(`Livro "${livro.titulo}" adicionado à biblioteca "${this.nome}".`);
    }

    async emprestarLivro(titulo: string) {
        try {
            console.log(`Tentando emprestar "${titulo}"...`);
            await this.delay(1000);

            const livro = this.livros.find(l => l.titulo === titulo);
            if (!livro) {
                throw new Error(`O livro "${titulo}" não foi encontrado.`);
            }

            if (!livro.disponivel) {
                throw new Error(`O livro "${titulo}" já está emprestado.`);
            }

            livro.disponivel = false;
            console.log(`Livro "${titulo}" emprestado com sucesso.`);
        } catch (erro: any) {
            console.error("Erro:", erro.message);
        }
    }

    async devolverLivro(titulo: string) {
        try {
            console.log(`Tentando devolver "${titulo}"...`);
            await this.delay(1000);

            const livro = this.livros.find(l => l.titulo === titulo);
            if (!livro) {
                throw new Error(`O livro "${titulo}" não pertence a esta biblioteca.`);
            }

            if (livro.disponivel) {
                throw new Error(`O livro "${titulo}" já estava disponível.`);
            }

            livro.disponivel = true;
            console.log(`Livro "${titulo}" devolvido com sucesso e agora está disponível.`);
        } catch (erro: any) {
            console.error("Erro:", erro.message);
        }
    }

    listarLivros() {
        console.log(`\nLivros disponíveis na biblioteca "${this.nome}":`);
        this.livros.forEach(livro => {
            console.log(`- ${livro.titulo} (${livro.autor}) → ${livro.disponivel ? "Disponível" : "Emprestado"}`);
        });
    }
}

async function main() {
    const biblioteca = new Biblioteca("Biblioteca da Fantasia");

    biblioteca.adicionarLivro(new Livro("Harry Potter e a Pedra Filosofal", "J.K. Rowling"));
    biblioteca.adicionarLivro(new Livro("Harry Potter e o Prisioneiro de Azkaban", "J.K. Rowling"));
    biblioteca.adicionarLivro(new Livro("O Senhor dos Anéis: A Sociedade do Anel", "J.R.R. Tolkien"));
    biblioteca.adicionarLivro(new Livro("O Hobbit", "J.R.R. Tolkien"));

    biblioteca.listarLivros();

    await biblioteca.emprestarLivro("Harry Potter e a Pedra Filosofal");
    await biblioteca.emprestarLivro("Harry Potter e a Pedra Filosofal"); 
    await biblioteca.devolverLivro("Harry Potter e a Pedra Filosofal");
    await biblioteca.devolverLivro("Harry Potter e a Pedra Filosofal"); 

    biblioteca.listarLivros();
}

main();
