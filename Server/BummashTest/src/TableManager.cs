namespace BummashTest.src;

public class TableManager
{
    private readonly ILogger<TableManager> _logger;
    private readonly string[][] allowanceTable;
    public TableManager(ILogger<TableManager> logger) {
        _logger = logger;
        string path;
        if (Environment.GetEnvironmentVariable("DOTNET_RUNNING_IN_CONTAINER") == "true")
            path = "/app/etc/table.csv";
        else 
            path = Path.GetFullPath(Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "..", "..", "etc", "table.csv"));
        if (!File.Exists(path))
            throw new FileLoadException($"Не найдена таблица {path}");

        var lines=File.ReadAllLines(path);
        if (lines.Length == 0)
            return;

        int columns = lines[0].Split(',').Length;
        allowanceTable = new string[lines.Length][];
        for (int i = 0; i < lines.Length; i++)
            allowanceTable[i] = lines[i].Split(",");
        _logger.LogInformation($"Загружено {lines.Length} строк и {lines[0].Length} столбцов из таблицы");
    }
    public string? GetAllowance(double height,double diameter)
    {
        try
        {
            int row = 1, col = 1;
            for (; col < allowanceTable[0].Length; col++)
            {
                var range = allowanceTable[0][col].Split("-").Select(double.Parse).ToArray();
                if (diameter <= range[1] && diameter > range[0])
                    break;
            }
            for (; row < allowanceTable.Length; row++)
            {
                var range = allowanceTable[row][0].Split("-").Select(double.Parse).ToArray();
                if (height <= range[1] && height > range[0])
                    break;
            }
            return allowanceTable[row][col] == "-" ? null : allowanceTable[row][col];
        }
        catch { return null; }
    }
}
