using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace LearnCS.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class AddPromoCodesAndSubscriptionCheckout : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<bool>(
                name: "cancel_at_period_end",
                schema: "platform",
                table: "user_subscriptions",
                type: "boolean",
                nullable: false,
                defaultValue: false);

            migrationBuilder.AddColumn<DateTime>(
                name: "cancelled_at",
                schema: "platform",
                table: "user_subscriptions",
                type: "timestamp with time zone",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "discount_percent",
                schema: "platform",
                table: "subscription_requests",
                type: "integer",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<decimal>(
                name: "final_price",
                schema: "platform",
                table: "subscription_requests",
                type: "numeric(10,2)",
                precision: 10,
                scale: 2,
                nullable: false,
                defaultValue: 0m);

            migrationBuilder.AddColumn<string>(
                name: "order_reference",
                schema: "platform",
                table: "subscription_requests",
                type: "character varying(64)",
                maxLength: 64,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<decimal>(
                name: "original_price",
                schema: "platform",
                table: "subscription_requests",
                type: "numeric(10,2)",
                precision: 10,
                scale: 2,
                nullable: false,
                defaultValue: 0m);

            migrationBuilder.AddColumn<string>(
                name: "payment_method",
                schema: "platform",
                table: "subscription_requests",
                type: "character varying(64)",
                maxLength: 64,
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "payment_reference",
                schema: "platform",
                table: "subscription_requests",
                type: "character varying(200)",
                maxLength: 200,
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "promo_code_applied",
                schema: "platform",
                table: "subscription_requests",
                type: "character varying(64)",
                maxLength: 64,
                nullable: true);

            migrationBuilder.CreateTable(
                name: "promo_codes",
                schema: "platform",
                columns: table => new
                {
                    id = table.Column<Guid>(type: "uuid", nullable: false),
                    code = table.Column<string>(type: "character varying(64)", maxLength: 64, nullable: false),
                    influencer_name = table.Column<string>(type: "character varying(160)", maxLength: 160, nullable: true),
                    target_plan_id = table.Column<string>(type: "character varying(60)", maxLength: 60, nullable: true),
                    discount_percent = table.Column<int>(type: "integer", nullable: false),
                    max_redemptions = table.Column<int>(type: "integer", nullable: false, defaultValue: 0),
                    current_redemptions = table.Column<int>(type: "integer", nullable: false, defaultValue: 0),
                    expires_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    is_active = table.Column<bool>(type: "boolean", nullable: false, defaultValue: true),
                    created_by_user_id = table.Column<Guid>(type: "uuid", nullable: true),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    updated_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_promo_codes", x => x.id);
                });

            migrationBuilder.CreateIndex(
                name: "ix_promo_codes_code",
                schema: "platform",
                table: "promo_codes",
                column: "code",
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "promo_codes",
                schema: "platform");

            migrationBuilder.DropColumn(
                name: "cancel_at_period_end",
                schema: "platform",
                table: "user_subscriptions");

            migrationBuilder.DropColumn(
                name: "cancelled_at",
                schema: "platform",
                table: "user_subscriptions");

            migrationBuilder.DropColumn(
                name: "discount_percent",
                schema: "platform",
                table: "subscription_requests");

            migrationBuilder.DropColumn(
                name: "final_price",
                schema: "platform",
                table: "subscription_requests");

            migrationBuilder.DropColumn(
                name: "order_reference",
                schema: "platform",
                table: "subscription_requests");

            migrationBuilder.DropColumn(
                name: "original_price",
                schema: "platform",
                table: "subscription_requests");

            migrationBuilder.DropColumn(
                name: "payment_method",
                schema: "platform",
                table: "subscription_requests");

            migrationBuilder.DropColumn(
                name: "payment_reference",
                schema: "platform",
                table: "subscription_requests");

            migrationBuilder.DropColumn(
                name: "promo_code_applied",
                schema: "platform",
                table: "subscription_requests");
        }
    }
}
