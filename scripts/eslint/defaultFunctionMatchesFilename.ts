import path from "node:path";
import type { Rule } from "eslint";

const defaultFunctionMatchesFilename: Rule.RuleModule = {
    meta: {
        type: "problem",
        docs: { description: "Require a default exported function to match its filename" },
        schema: [],
        messages: {
            mismatch: "Default exported function '{{name}}' must match filename '{{filename}}'.",
            anonymous: "Default exported functions must be named after their file ('{{filename}}').",
        },
    },
    create(context) {
        const filename = path.basename(context.filename, path.extname(context.filename));
        const localFunctions = new Set<string>();

        return {
            Program(node) {
                for (const statement of node.body) {
                    const declaration = statement.type === "ExportNamedDeclaration" ? statement.declaration : statement;
                    if (declaration?.type === "FunctionDeclaration" && declaration.id) {
                        localFunctions.add(declaration.id.name);
                    }
                    if (declaration?.type === "VariableDeclaration") {
                        for (const variable of declaration.declarations) {
                            if (
                                variable.id.type === "Identifier" &&
                                (variable.init?.type === "ArrowFunctionExpression" ||
                                    variable.init?.type === "FunctionExpression")
                            ) {
                                localFunctions.add(variable.id.name);
                            }
                        }
                    }
                }
            },
            "ExportDefaultDeclaration:exit"(node) {
                const declaration = node.declaration;
                const isFunction =
                    declaration.type === "FunctionDeclaration" || declaration.type === "FunctionExpression";
                if (isFunction && !declaration.id) {
                    context.report({ node, messageId: "anonymous", data: { filename } });
                    return;
                }
                if (declaration.type === "ArrowFunctionExpression") {
                    context.report({ node, messageId: "anonymous", data: { filename } });
                    return;
                }
                const name = isFunction
                    ? declaration.id?.name
                    : declaration.type === "Identifier"
                      ? declaration.name
                      : null;
                if (name && (isFunction || localFunctions.has(name)) && name !== filename) {
                    context.report({ node, messageId: "mismatch", data: { name, filename } });
                }
            },
        };
    },
};

export default defaultFunctionMatchesFilename;
