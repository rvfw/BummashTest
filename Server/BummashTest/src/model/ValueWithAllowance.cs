namespace BummashTest.src.model;

public class ValueWithDeviations
{
    public double Value { get; set; }
    public double Deviations { get; set; }
    public double Maximum { get { return Value+Deviations; } }
    public double Minimum { get { return Value - Deviations; } }
    public ValueWithDeviations(double allowance, double deviations)
    {
        Value = allowance;
        Deviations = deviations;
    }
    public ValueWithDeviations(string str)
    {
        double[] values=str.Split('±').Select(double.Parse).ToArray();
        Value = values[0];
        Deviations = values[1];
    }
}
