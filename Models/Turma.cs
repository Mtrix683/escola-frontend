namespace EscolaApi.Models
{
    public class Turma
    {
        public int Id { get; set; }

        public string Nome { get; set; }

        public int SerieId { get; set; }

        public Serie Serie { get; set; }

        public ICollection<Matricula> Matriculas { get; set; }
    }
}