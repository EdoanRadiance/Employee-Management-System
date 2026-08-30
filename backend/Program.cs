using EmployeeManagement.Data;
using EmployeeManagement.Models;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

builder.Services.AddControllers();
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngularApp", policy =>
    {
        policy.WithOrigins("http://localhost:4200")
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    db.Database.EnsureCreated();

    if (!db.Employees.Any())
    {
        db.Employees.AddRange(
            new Employee
            {
                Name = "Alice Johnson",
                Department = "Engineering",
                Position = "Senior Developer",
                Email = "alice.johnson@example.com",
                Salary = 95000,
                IsActive = true,
                HireDate = "2022-03-15"
            },
            new Employee
            {
                Name = "Bob Smith",
                Department = "Human Resources",
                Position = "HR Manager",
                Email = "bob.smith@example.com",
                Salary = 72000,
                IsActive = true,
                HireDate = "2021-07-10"
            },
            new Employee
            {
                Name = "Carol White",
                Department = "Marketing",
                Position = "Marketing Specialist",
                Email = "carol.white@example.com",
                Salary = 68000,
                IsActive = true,
                HireDate = "2023-01-05"
            },
            new Employee
            {
                Name = "David Brown",
                Department = "Engineering",
                Position = "QA Engineer",
                Email = "david.brown@example.com",
                Salary = 70000,
                IsActive = false,
                HireDate = "2020-11-20"
            }
        );
        db.SaveChanges();
    }
}

app.UseCors("AllowAngularApp");
app.MapControllers();
app.MapGet("/", () => Results.Redirect("/api/employee"));
app.Run();
