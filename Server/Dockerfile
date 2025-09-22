FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
WORKDIR /src

COPY ["/BummashTest/BummashTest.csproj", "."]
RUN dotnet restore "BummashTest.csproj"

COPY . .
RUN dotnet publish -c Release -o /app/publish

FROM mcr.microsoft.com/dotnet/aspnet:9.0
WORKDIR /app

ENV TABLE_PATH=/app/etc/table.csv
ENV ASPNETCORE_ENVIRONMENT=Production
ENV ASPNETCORE_URLS=http://+:80

COPY --from=build /app/publish .
COPY --from=build /src/etc/table.csv /app/etc/table.csv
ENTRYPOINT ["dotnet", "BummashTest.dll"]