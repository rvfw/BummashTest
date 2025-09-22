namespace BummashTest.src.model;

public class ResultDto
{
    public double H1 { get; set;}
    public double H2 { get; set;}

    public ValueWithDeviations Allowance1 { get; set; }
    public ValueWithDeviations Allowance2 { get; set; }

    public ValueWithDeviations WorkpieceHeight { get; set;}
    public ValueWithDeviations WorkpieceHeightWithAllowance { get; set; }
    public double DetailDiameter { get; set; }
    public double DetailInnerDiameter { get; set; }
    public ValueWithDeviations WorkpieceDiameter { get; set; }
    public ValueWithDeviations WorkpieceDiameterWithAllowance { get; set; }
    public ValueWithDeviations WorkpieceInnerDiameter { get; set; }
    public ValueWithDeviations WorkpieceInnerDiameterWithAllowance { get; set; }

    public double NominalMass { get; set; }
    public double MaximumMass { get; set; }
    public double NominalMassWithAllowance { get; set; }
    public double MaximumMassWithAllowance { get; set; }
}