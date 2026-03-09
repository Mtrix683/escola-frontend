namespace EscolaApi.Models

{
public class Aluno
{
    public int Id { get; set; }

    public string Nome { get; set; }

    public string Email { get; set; }

    public ICollection<Matricula> Matriculas { get; set; }
}
}