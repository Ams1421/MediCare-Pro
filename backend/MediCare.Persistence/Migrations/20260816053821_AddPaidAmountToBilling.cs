using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace MediCare.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class AddPaidAmountToBilling : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<decimal>(
                name: "PaidAmount",
                table: "Billings",
                type: "decimal(18,2)",
                nullable: false,
                defaultValue: 0m);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "PaidAmount",
                table: "Billings");
        }
    }
}
