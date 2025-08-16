const { SlashCommandBuilder, MessageFlags } = require('discord.js');
const db = require("../../core/db");

module.exports = {
	data: new SlashCommandBuilder()
		.setName("start")
		.setDescription("Rechercher vos films ou séries a l'aide d'une seule commande")
		.addStringOption(
			option => option.setName("type")
				.setDescription("Choisissez entre films et series")
				.addChoices(
					{name: "Films", value:"films"},
					{name: "Séries", value:"series"}
				)
				.setRequired(true)
		),
	async execute(interaction) {
		const option = interaction.options.getString("type");
		await interaction.reply({
			
			flags: MessageFlags.Ephemeral
		})
	}
}
