using Microsoft.EntityFrameworkCore;
using EscolaApi.Models;

namespace EscolaApi.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<Segmento> Segmentos { get; set; }

        public DbSet<Serie> Series { get; set; }

        public DbSet<Turma> Turmas { get; set; }

        public DbSet<Aluno> Alunos { get; set; }

        public DbSet<Matricula> Matriculas { get; set; }
    }
}