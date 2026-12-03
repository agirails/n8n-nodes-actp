/**
 * ESLint configuration for the n8n community node.
 *
 * Uses the rule sets of eslint-plugin-n8n-nodes-base, the linter n8n itself
 * applies to community nodes: one set for package.json, one for credentials,
 * one for nodes.
 */
module.exports = {
	root: true,
	env: {
		es6: true,
		node: true,
	},
	parser: '@typescript-eslint/parser',
	parserOptions: {
		sourceType: 'module',
		extraFileExtensions: ['.json'],
	},
	ignorePatterns: ['.eslintrc.js', '**/*.js', '**/node_modules/**', '**/dist/**'],
	overrides: [
		{
			files: ['package.json'],
			plugins: ['eslint-plugin-n8n-nodes-base'],
			extends: ['plugin:n8n-nodes-base/community'],
			rules: {
				// The package is licensed Apache-2.0 on purpose.
				'n8n-nodes-base/community-package-json-license-not-default': 'off',
			},
		},
		{
			files: ['./credentials/**/*.ts'],
			plugins: ['eslint-plugin-n8n-nodes-base'],
			extends: ['plugin:n8n-nodes-base/credentials'],
			rules: {
				// documentationUrl is a full URL, which the rule misreads as a miscased slug.
				'n8n-nodes-base/cred-class-field-documentation-url-miscased': 'off',
			},
		},
		{
			files: ['./nodes/**/*.ts'],
			plugins: ['eslint-plugin-n8n-nodes-base'],
			extends: ['plugin:n8n-nodes-base/nodes'],
			rules: {
				// The node directory and file are named after the protocol acronym.
				'n8n-nodes-base/node-filename-against-convention': 'off',
				// Operations and states are listed in protocol order, not alphabetically.
				'n8n-nodes-base/node-param-options-type-unsorted-items': 'off',
				// Product names such as "x402" keep their own casing.
				'n8n-nodes-base/node-param-display-name-miscased': 'off',
			},
		},
	],
};
