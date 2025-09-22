using System.ComponentModel.DataAnnotations;

namespace BummashTest.src.model;

public class DataDto
{
    [Range(0, int.MaxValue,ErrorMessage ="Диаметр должен быть больше 0")]
    public double Diameter { get; set; }
    [Range(0, int.MaxValue, ErrorMessage = "Внутренний диаметр должен быть больше 0")]
    public double InnerDiameter {  get; set; }
    [Range(0, int.MaxValue, ErrorMessage = "Высота должна быть больше 0")]
    public double Height { get; set; }
    [Range(1, int.MaxValue, ErrorMessage = "Длина реза должна быть больше 0")]
    public double CuttingLength { get; set; }
    [Range(1, int.MaxValue, ErrorMessage = "Количество должно быть больше 0")]
    public int Count {get; set;}
    public int CutsCount { get=>Count-1; }
    [Range(0, int.MaxValue, ErrorMessage = "Напуск на пробу должен быть положительным")]
    public double InspectionAllowance { get; set; }
    [Range(0, int.MaxValue, ErrorMessage = "Напуск на термообработку должен быть положительным")]
    public double ThermalAllowance { get; set; }
    public void Validate()
    {
        var results = new List<ValidationResult>();
        var context = new ValidationContext(this);
        if (!Validator.TryValidateObject(this, context, results, true))
        {
            var errors = string.Join(", ", results.Select(x => x.ErrorMessage));
            throw new ValidationException(errors);
        }
    }
}
