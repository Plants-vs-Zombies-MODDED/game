import { oSnorkelZombie } from "./oSnorkelZombie.js";
export var oSmallSnorkelZombie = InheritO(oSnorkelZombie, {
	EName: "oSmallSnorkelZombie",
	CName: "小潜水僵尸",
	HP: 67,
	width: 71,
	height: 100,
	beAttackedPointL: 20,
	beAttackedPointR: 50,
	BreakPoint: 25,
	Init(e, g, c, b) {
		var a = 0;
		var f = this;
		var d = [];
		g.AttackedRX = (g.X = (g.ZX = g.AttackedLX = e) - g.beAttackedPointL) + g.beAttackedPointR;
		while (--b) {
			g.CanPass(b, c[b]) && (d[a++] = b);
		}
		g.ArR = d;
		g.ArHTML = [
			'<div id="',
			'" style="position:absolute;display:',
			";left:",
			"px;top:",
			"px;z-index:",
			'"><img src="' + ShadowPNG + '" style="' + g.getShadow(g) + '"><img style="position:absolute;clip:rect(0,auto,',
			",0);width:71px;height:100px;top:",
			'px" src="',
			'"></div>',
		];
	},
	GoingDieHead(c, a, b) {
		oSym.addTask(200, ClearChild, [
			NewImg(0, a[b.HeadGif], "width:71px;height:105px;left:" + b.AttackedLX + "px;top:" + (b.pixelTop - 20) + "px;z-index:" + b.zIndex, EDPZ),
		]);
	},
	getShadow(a) {
		return "width:43px;height:18px;left:" + a.beAttackedPointL + "px;top:" + (a.height - 45) + "px";
	},
});
