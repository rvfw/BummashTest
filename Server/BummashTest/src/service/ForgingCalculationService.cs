using BummashTest.src.model;

namespace BummashTest.src.service;

public class ForgingCalculationService
{
    private const double steelWeight= 7.8 * 10E-9;
    private readonly TableManager _tableManager;
    public ForgingCalculationService(TableManager tableManager)
    {
        _tableManager = tableManager;
    }
    public ResultDto Calculate(DataDto data)
    {
        var result= new ResultDto();

        result.H1 = FindH1(data.Height, data.Count, data.CuttingLength, data.CutsCount, data.ThermalAllowance);
        result.H2 = FindH2(data.Height, data.Count, data.CuttingLength, data.CutsCount, data.InspectionAllowance, data.ThermalAllowance);
        var allowance1 = _tableManager.GetAllowance(result.H1, data.Diameter);
        var allowance2 = _tableManager.GetAllowance(result.H2, data.Diameter);

        if (allowance1 == null)
            throw new KeyNotFoundException($"Припуск и предельное отклонение для детали с высотой {result.H1} и диаметром {data.Diameter} не найдены в таблице");
        if (allowance2 == null)
            throw new KeyNotFoundException($"Припуск и предельное отклонение для детали с высотой {result.H2} и диаметром {data.Diameter} не найдены в таблице");
        result.Allowance1 = new ValueWithDeviations(allowance1);
        result.Allowance2 = new ValueWithDeviations(allowance2);

        result.WorkpieceHeight = FindWorkpieceHeight(result.H1, result.Allowance1);
        result.WorkpieceHeightWithAllowance = FindWorkpieceHeight(result.H2, result.Allowance2);

        result.DetailDiameter = FindDetailDiameter(data.Diameter, data.ThermalAllowance);
        result.DetailInnerDiameter = FindDetailInnerDiameter(data.InnerDiameter, data.ThermalAllowance);
        result.WorkpieceDiameter = FindWorkpieceDiameter(data.Diameter, result.Allowance1, data.ThermalAllowance);
        result.WorkpieceDiameterWithAllowance = FindWorkpieceDiameter(data.Diameter, result.Allowance2, data.ThermalAllowance);
        result.WorkpieceInnerDiameter = FindWorkpieceInnerDiameter(result.DetailInnerDiameter, result.Allowance1);
        result.WorkpieceInnerDiameterWithAllowance = FindWorkpieceInnerDiameter(result.DetailInnerDiameter, result.Allowance2);

        var diskNominal = FindMass(result.WorkpieceDiameter.Value, result.WorkpieceHeight.Value);
        var diskMaximal = FindMass(result.WorkpieceDiameter.Maximum, result.WorkpieceHeight.Maximum);
        var holeNominal = FindMass(result.WorkpieceInnerDiameter.Value, result.WorkpieceHeight.Value);
        var holeMaximal = FindMass(result.WorkpieceInnerDiameter.Minimum, result.WorkpieceHeight.Maximum);
        result.NominalMass = diskNominal-holeNominal;
        result.MaximumMass = diskMaximal - holeMaximal;

        var diskNominalWithAllowance = FindMass(result.WorkpieceDiameterWithAllowance.Value, result.WorkpieceHeightWithAllowance.Value);
        var diskMaximalWithAllowance = FindMass(result.WorkpieceDiameterWithAllowance.Maximum, result.WorkpieceHeightWithAllowance.Maximum);
        var holeNominalWithAllowance = FindMass(result.WorkpieceInnerDiameterWithAllowance.Value, result.WorkpieceHeightWithAllowance.Value);
        var holeMaximalWithAllowance = FindMass(result.WorkpieceInnerDiameterWithAllowance.Minimum, result.WorkpieceHeightWithAllowance.Maximum);
        result.NominalMassWithAllowance = diskNominalWithAllowance - holeNominalWithAllowance;
        result.MaximumMassWithAllowance = diskMaximalWithAllowance - holeMaximalWithAllowance;

        return result;
    }
    private double FindH1(double height, int count, double cuttingLength, int cutsCount, double thermalAllowance)
    {
        return height * count + cuttingLength * cutsCount + thermalAllowance;
    }
    private double FindH2(double height, int count, double cuttingLength, int cutsCount, double inspectionAllowance, double thermalAllowance)
    {
        return height * count + cuttingLength * cutsCount + inspectionAllowance + thermalAllowance;
    }
    private ValueWithDeviations FindWorkpieceHeight(double H,ValueWithDeviations allowance)
    {
        return new ValueWithDeviations(H+allowance.Value,allowance.Deviations);
    }
    private double FindDetailDiameter(double diameter, double thermalAllowance)
    {
        return diameter + thermalAllowance;
    }
    private double FindDetailInnerDiameter(double innerDiameter, double thermalAllowance)
    {
        return innerDiameter - thermalAllowance;
    }
    private ValueWithDeviations FindWorkpieceDiameter(double diameter,ValueWithDeviations allowance, double thermalAllowance)
    {
        return new ValueWithDeviations(diameter + thermalAllowance+allowance.Value,allowance.Deviations);
    }
    private ValueWithDeviations FindWorkpieceInnerDiameter(double workpieceDiameter, ValueWithDeviations allowance)
    {
        return new(workpieceDiameter-allowance.Value,3*allowance.Deviations);
    }

    private double FindMass(double diameter, double height)
    {
        var volume=Math.PI * diameter*diameter * height/4;
        return volume * steelWeight/10;
    }
}
