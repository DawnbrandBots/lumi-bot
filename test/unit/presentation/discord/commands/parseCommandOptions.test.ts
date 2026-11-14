import { describe, expect, expectTypeOf, test, vi } from "vitest";
import { ApplicationCommandOptionType } from "discord.js";
import { adminCommandCommandRegistrationData } from "../../../../../src/presentation/discord/commandRegistrationData/admin.ts";
import { lfgManageCommandCommandRegistrationData } from "../../../../../src/presentation/discord/commandRegistrationData/lfgManage.ts";
import { searchCommandCommandRegistrationData } from "../../../../../src/presentation/discord/commandRegistrationData/search.ts";
import parseCommandOptions from "../../../../../src/presentation/discord/commands/parseCommandOptions.ts";

describe(parseCommandOptions.name, () => {
    test("parses root options and derives required and optional property types", () => {
        const parsed = parseCommandOptions({
            registrationData: searchCommandCommandRegistrationData,
            resolver: { getString: vi.fn().mockReturnValue("Elfire"), getBoolean: vi.fn().mockReturnValue(null) },
        });

        expect(parsed).toEqual({ ok: true, options: { terms: "Elfire", show_response: null } });
        if (parsed.ok) {
            expectTypeOf(parsed.options.terms).toEqualTypeOf<string>();
            expectTypeOf(parsed.options.show_response).toEqualTypeOf<boolean | null>();
        }
    });

    test("selects options from a grouped subcommand", () => {
        const parsed = parseCommandOptions({
            registrationData: adminCommandCommandRegistrationData,
            route: ["lfg", "role"] as const,
            resolver: { getString: vi.fn().mockReturnValue("add"), getRole: vi.fn().mockReturnValue({ id: "role-1" }) },
        });

        expect(parsed).toEqual({ ok: true, options: { action: "add", role: { id: "role-1" } } });
    });

    test("stops before dispatch when a required value is missing", () => {
        const getString = vi.fn();
        const parsed = parseCommandOptions({
            registrationData: lfgManageCommandCommandRegistrationData,
            route: ["create"] as const,
            resolver: { getUser: vi.fn().mockReturnValue(null), getString },
        });

        expect(parsed).toEqual({ ok: false, missingOption: "player" });
        expect(getString).not.toHaveBeenCalled();
    });

    test("parses mentionable and attachment options", () => {
        const mentionable = { id: "role-1" };
        const attachment = { id: "file-1" };
        const parsed = parseCommandOptions({
            registrationData: {
                options: [
                    {
                        type: ApplicationCommandOptionType.Mentionable,
                        name: "target",
                        description: "Target",
                        required: true,
                    },
                    {
                        type: ApplicationCommandOptionType.Attachment,
                        name: "file",
                        description: "File",
                        required: true,
                    },
                ] as const,
            },
            resolver: {
                getMentionable: vi.fn().mockReturnValue(mentionable),
                getAttachment: vi.fn().mockReturnValue(attachment),
            },
        });

        expect(parsed).toEqual({ ok: true, options: { target: mentionable, file: attachment } });
    });
});
