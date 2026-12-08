using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace LearnCS.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class AddUnitSessionsAndQuestionScoping : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "ix_unit_question_mapping_unique",
                schema: "learning",
                table: "unit_question_mappings");

            migrationBuilder.AddColumn<string>(
                name: "session_id",
                schema: "learning",
                table: "unit_sections",
                type: "character varying(160)",
                maxLength: 160,
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "module_id",
                schema: "learning",
                table: "unit_question_mappings",
                type: "character varying(120)",
                maxLength: 120,
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "path_id",
                schema: "learning",
                table: "unit_question_mappings",
                type: "character varying(100)",
                maxLength: 100,
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "scope_level",
                schema: "learning",
                table: "unit_question_mappings",
                type: "character varying(30)",
                maxLength: 30,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "session_id",
                schema: "learning",
                table: "unit_question_mappings",
                type: "character varying(160)",
                maxLength: 160,
                nullable: true);

            migrationBuilder.CreateTable(
                name: "unit_sessions",
                schema: "learning",
                columns: table => new
                {
                    id = table.Column<string>(type: "character varying(160)", maxLength: 160, nullable: false),
                    unit_id = table.Column<string>(type: "character varying(150)", maxLength: 150, nullable: false),
                    title_en = table.Column<string>(type: "character varying(250)", maxLength: 250, nullable: false),
                    title_ar = table.Column<string>(type: "character varying(250)", maxLength: 250, nullable: false),
                    description_en = table.Column<string>(type: "character varying(2000)", maxLength: 2000, nullable: false),
                    description_ar = table.Column<string>(type: "character varying(2000)", maxLength: 2000, nullable: false),
                    objectives_en_json = table.Column<string>(type: "text", nullable: true),
                    objectives_ar_json = table.Column<string>(type: "text", nullable: true),
                    estimated_minutes = table.Column<int>(type: "integer", nullable: false),
                    display_order = table.Column<int>(type: "integer", nullable: false),
                    requires_assessment = table.Column<bool>(type: "boolean", nullable: false),
                    assessment_question_count = table.Column<int>(type: "integer", nullable: false),
                    pass_percentage = table.Column<int>(type: "integer", nullable: false),
                    external_references_json = table.Column<string>(type: "text", nullable: true),
                    publish_status = table.Column<int>(type: "integer", nullable: false),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    updated_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_unit_sessions", x => x.id);
                    table.ForeignKey(
                        name: "FK_unit_sessions_reusable_units_unit_id",
                        column: x => x.unit_id,
                        principalSchema: "learning",
                        principalTable: "reusable_units",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "user_session_progress",
                schema: "learning",
                columns: table => new
                {
                    id = table.Column<Guid>(type: "uuid", nullable: false),
                    user_id = table.Column<Guid>(type: "uuid", nullable: false),
                    unit_id = table.Column<string>(type: "character varying(150)", maxLength: 150, nullable: false),
                    session_id = table.Column<string>(type: "character varying(160)", maxLength: 160, nullable: false),
                    is_completed = table.Column<bool>(type: "boolean", nullable: false),
                    assessment_passed = table.Column<bool>(type: "boolean", nullable: false),
                    best_score_percentage = table.Column<decimal>(type: "numeric(5,2)", precision: 5, scale: 2, nullable: false),
                    attempts_count = table.Column<int>(type: "integer", nullable: false),
                    last_section_id = table.Column<string>(type: "character varying(160)", maxLength: 160, nullable: true),
                    completed_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    updated_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_user_session_progress", x => x.id);
                });

            migrationBuilder.CreateIndex(
                name: "ix_unit_sections_session_id",
                schema: "learning",
                table: "unit_sections",
                column: "session_id");

            migrationBuilder.CreateIndex(
                name: "ix_unit_question_mapping_session_id",
                schema: "learning",
                table: "unit_question_mappings",
                column: "session_id");

            migrationBuilder.CreateIndex(
                name: "ix_unit_question_mapping_unique_v2",
                schema: "learning",
                table: "unit_question_mappings",
                columns: new[] { "unit_id", "question_id", "session_id", "section_id" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "ix_unit_sessions_unit_id",
                schema: "learning",
                table: "unit_sessions",
                column: "unit_id");

            migrationBuilder.CreateIndex(
                name: "ix_user_session_progress_user_session",
                schema: "learning",
                table: "user_session_progress",
                columns: new[] { "user_id", "session_id" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "ix_user_session_progress_user_unit",
                schema: "learning",
                table: "user_session_progress",
                columns: new[] { "user_id", "unit_id" });

            migrationBuilder.AddForeignKey(
                name: "FK_unit_question_mappings_unit_sessions_session_id",
                schema: "learning",
                table: "unit_question_mappings",
                column: "session_id",
                principalSchema: "learning",
                principalTable: "unit_sessions",
                principalColumn: "id",
                onDelete: ReferentialAction.SetNull);

            migrationBuilder.AddForeignKey(
                name: "FK_unit_sections_unit_sessions_session_id",
                schema: "learning",
                table: "unit_sections",
                column: "session_id",
                principalSchema: "learning",
                principalTable: "unit_sessions",
                principalColumn: "id",
                onDelete: ReferentialAction.SetNull);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_unit_question_mappings_unit_sessions_session_id",
                schema: "learning",
                table: "unit_question_mappings");

            migrationBuilder.DropForeignKey(
                name: "FK_unit_sections_unit_sessions_session_id",
                schema: "learning",
                table: "unit_sections");

            migrationBuilder.DropTable(
                name: "unit_sessions",
                schema: "learning");

            migrationBuilder.DropTable(
                name: "user_session_progress",
                schema: "learning");

            migrationBuilder.DropIndex(
                name: "ix_unit_sections_session_id",
                schema: "learning",
                table: "unit_sections");

            migrationBuilder.DropIndex(
                name: "ix_unit_question_mapping_session_id",
                schema: "learning",
                table: "unit_question_mappings");

            migrationBuilder.DropIndex(
                name: "ix_unit_question_mapping_unique_v2",
                schema: "learning",
                table: "unit_question_mappings");

            migrationBuilder.DropColumn(
                name: "session_id",
                schema: "learning",
                table: "unit_sections");

            migrationBuilder.DropColumn(
                name: "module_id",
                schema: "learning",
                table: "unit_question_mappings");

            migrationBuilder.DropColumn(
                name: "path_id",
                schema: "learning",
                table: "unit_question_mappings");

            migrationBuilder.DropColumn(
                name: "scope_level",
                schema: "learning",
                table: "unit_question_mappings");

            migrationBuilder.DropColumn(
                name: "session_id",
                schema: "learning",
                table: "unit_question_mappings");

            migrationBuilder.CreateIndex(
                name: "ix_unit_question_mapping_unique",
                schema: "learning",
                table: "unit_question_mappings",
                columns: new[] { "unit_id", "question_id", "section_id" },
                unique: true);
        }
    }
}
