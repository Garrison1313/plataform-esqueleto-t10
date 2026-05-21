const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Behaviors.solid,
		C3.Behaviors.Platform,
		C3.Behaviors.scrollto,
		C3.Behaviors.Sin,
		C3.Behaviors.jumpthru,
		C3.Plugins.Text,
		C3.Plugins.Sprite.Cnds.OnCollision,
		C3.Plugins.Sprite.Acts.Destroy,
		C3.Plugins.System.Acts.Wait,
		C3.Plugins.Text.Acts.SetVisible,
		C3.Plugins.System.Acts.ResetGlobals,
		C3.Plugins.System.Acts.RestartLayout,
		C3.Plugins.System.Acts.AddVar,
		C3.Plugins.Text.Acts.SetText,
		C3.Plugins.System.Cnds.CompareVar,
		C3.Behaviors.Platform.Acts.SetIgnoreInput
	];
};
self.C3_JsPropNameTable = [
	{Sólido: 0},
	{Sprite: 0},
	{Plataforma: 0},
	{CentrarEm: 0},
	{Sprite2: 0},
	{Senóide: 0},
	{Sprite3: 0},
	{Sprite4: 0},
	{Sprite5: 0},
	{Sprite6: 0},
	{Sprite7: 0},
	{PularAtravés: 0},
	{Sprite8: 0},
	{Osso1: 0},
	{Osso3: 0},
	{Osso2: 0},
	{PontuacaoTexto: 0},
	{Sprite9: 0},
	{PontuacaoTexto2: 0},
	{PontuacaoTexto3: 0},
	{Osso4: 0},
	{Osso5: 0},
	{Pontuacao: 0}
];

self.InstanceType = {
	Sprite: class extends self.ISpriteInstance {},
	Sprite2: class extends self.ISpriteInstance {},
	Sprite3: class extends self.ISpriteInstance {},
	Sprite4: class extends self.ISpriteInstance {},
	Sprite5: class extends self.ISpriteInstance {},
	Sprite6: class extends self.ISpriteInstance {},
	Sprite7: class extends self.ISpriteInstance {},
	Sprite8: class extends self.ISpriteInstance {},
	Osso1: class extends self.ISpriteInstance {},
	Osso3: class extends self.ISpriteInstance {},
	Osso2: class extends self.ISpriteInstance {},
	PontuacaoTexto: class extends self.ITextInstance {},
	Sprite9: class extends self.ISpriteInstance {},
	PontuacaoTexto2: class extends self.ITextInstance {},
	PontuacaoTexto3: class extends self.ITextInstance {},
	Osso4: class extends self.ISpriteInstance {},
	Osso5: class extends self.ISpriteInstance {}
}