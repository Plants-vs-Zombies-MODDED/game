import { OrnNoneZombies } from "./OrnNoneZombies.js";
export var OrnIZombies = (function () {
	var a = function (f, b) {
		var d = f.OrnHP;
		var c = f.HP;
		var e = OrnNoneZombies.prototype;
		(d = f.OrnHP -= b) < 1 &&
			((f.HP += d),
			(f.Ornaments = 0),
			(f.EleBody.src = f.PicArr[[(f.NormalGif = f.OrnLostNormalGif), (f.AttackGif = f.OrnLostAttackGif)][f.isAttacking]]),
			(f.PlayNormalballAudio = e.PlayNormalballAudio),
			(f.PlayFireballAudio = e.PlayFireballAudio),
			(f.PlaySlowballAudio = e.PlaySlowballAudio),
			(f.getHit = f.getHit0 = f.getHit1 = f.getHit2 = f.getHit3 = e.getHit));
		f.SetAlpha(f, f.EleBody, 50, 0.5);
		oSym.addTask(
			10,
			(h, g) => {
				(g = $Z[h]) && g.SetAlpha(g, g.EleBody, 100, 1);
			},
			[f.id]
		);
	};
	return InheritO(OrnNoneZombies, {
		Ornaments: 1,
		OrnLostNormalGif: 9,
		OrnLostAttackGif: 10,
		getHit: a,
		getHit0: a,
		getHit1: a,
		getHit2: a,
		getHit3: a,
	});
})();
