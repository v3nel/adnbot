const { SlashCommandBuilder } = require("discord.js");

module.exports = {
	data: new SlashCommandBuilder()
		.setName("add")
		.setDescription("Ajouter un film ou une serie a la base de donnée")
		.addStringOption( option => 
			option.setName("type")
				.setDescription("Choisissez d'ajouter un film ou une série")
				.setChoices(
					{name: "Film", value: "film"},
					{name: "Serie", value: "serie"}
				)
				.setRequired(true)
		)
		.setDefaultMemberPermissions(8),
	async execute (interaction) {
		await interaction.reply(`Vous avez choisi d'ajouter : ${interaction.options.getString("type")}`)
	}
}
