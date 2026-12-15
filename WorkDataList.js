// このファイルは、作品カードのデータをリストとして保存するファイルです。

class WorkData
{
	constructor
		(
			Thumbnail = "",		//? 画像
			Title = "",				//? 作品名
			Genre = "",				//? ジャンル
			Description = "",	//? 説明文
			TechNotes = "",		//? 工夫した点や注目してほしい点など
			Tools = [],				//? 使用ツール
			Period = "",				//? 製作期間
			TeamSize = "",		//? 制作人数
			Part = [],					//? 担当箇所
		)
		//! 初期化
		{
			this.Thumbnail = Thumbnail;
			this.Title = Title;
			this.Genre = Genre;
			this.Description = Description;
			this.TechNotes = TechNotes;
			this.Tools = Tools;
			this.Period = Period;
			this.TeamSize = TeamSize;
			this.Part = Part;
		}
}

//? コピペ用
// #region 
//new WorkData
//		(
//				Thumbnail = "",	//? 画像
//				Title = "",				//? 作品名
//				Genre = "",			//? ジャンル
//				Description = "",	//? 説明文
//				TechNotes = "",	//? 工夫した点や注目してほしい点など
//				Tools = [""],			//? 使用ツール
//				Period = "",			//? 製作期間
//				TeamSize = "",		//? 制作人数
//				Part = [""],				//? 担当箇所
//		),
// #endregion 

// #region 作品集（ゲーム）
const array_WorkDataList =
	[
		// #region ごかんかくし
		new WorkData
			(
					Thumbnail = "",	//? 画像
					Title = "ごかんかくし",				//? 作品名
					Genre = "ホラー",			//? ジャンル
					Description = "視線に反応する敵、音に反応する敵、触れると反応する敵の三種類の敵からかくれながら、廃墟から脱出するゲームです。",	//? 説明文
					TechNotes = "",	//? 工夫した点や注目してほしい点など
					Tools =["Unity", "Blender"],			//? 使用ツール
					Period = "制作中",			//? 製作期間
					TeamSize = "1人",		//? 制作人数
					Part = ["すべて"],				//? 担当箇所
			),
		// #endregion ごかんかくし

		// #region VoxSeraph
		new WorkData
			(
				Thumbnail = "",	//? 画像
				Title = "VoxSeraph",				//? 作品名
				Genre = "音ゲー",			//? ジャンル
				Description = "",	//? 説明文
				TechNotes = "",	//? 工夫した点や注目してほしい点など
				Tools = [""],			//? 使用ツール
				Period = "",			//? 製作期間
				TeamSize = "",		//? 制作人数
				Part = ["シェーダー", "エフェクト"],				//? 担当箇所
			),
		// #endregion VoxSeraph

		// #region 悪夢の箱庭（ユメノハコニワ）
		new WorkData
			(
				Thumbnail = "",	//? 画像
				Title = "悪夢の箱庭（ユメノハコニワ）",				//? 作品名
				Genre = "ホラー",			//? ジャンル
				Description = "",	//? 説明文
				TechNotes = "",	//? 工夫した点や注目してほしい点など
				Tools = ["Unity", "Blender"],			//? 使用ツール
				Period = "",			//? 製作期間
				TeamSize = "1人",		//? 制作人数
				Part = ["すべて"],				//? 担当箇所
			),
		// #endregion 悪夢の箱庭（ユメノハコニワ）

		// #region DominationChess
		new WorkData
			(
				Thumbnail = "",	//? 画像
				Title = "DominationChess",				//? 作品名
				Genre = "",			//? ジャンル
				Description = "",	//? 説明文
				TechNotes = "",	//? 工夫した点や注目してほしい点など
				Tools = ["Unity", "Blender"],			//? 使用ツール
				Period = "",			//? 製作期間
				TeamSize = "1人",		//? 制作人数
				Part = ["すべて"],				//? 担当箇所
			),
		// #endregion DominationChess

		// #region 終末に咲く花よ
		new WorkData
			(
				Thumbnail = "",	//? 画像
				Title = "終末に咲く花よ",				//? 作品名
				Genre = "3Dシューティング",			//? ジャンル
				Description = "",	//? 説明文
				TechNotes = "",	//? 工夫した点や注目してほしい点など
				Tools = ["Unity"],			//? 使用ツール
				Period = "",			//? 製作期間
				TeamSize = "1人",		//? 制作人数
				Part = ["すべて"],				//? 担当箇所
			),
		// #endregion 終末に咲く花よ
	];
// #endregion 作品集（ゲーム）


// #region 作品集（モデル）
const array_WorkDataList_Model =
	[
		// #region 作品１（）
		new WorkData
			(
				
					Thumbnail = "",	//? 画像
					Title = "",				//? 作品名
					Genre = "",			//? ジャンル
					Description = "",	//? 説明文
					TechNotes = "",		//? 工夫した点や注目してほしい点など
					Tools = ["Blender"],			//? 使用ツール
					Period = "制作中",			//? 製作期間
					TeamSize = "1人",		//? 制作人数
					Part = ["すべて"],				//? 担当箇所
				
			),
		// #endregion 作品１（）
	];
		// #endregion 作品集（モデル）

(function ()
	{
		//! #region HTMLにデータを渡す処理
		var div_WorkData = document.getElementById('workData'); // HTMLのなかのどのdivかを指定する。
		if (div_WorkData == null) { return; }
	
		for (var i = 0; i < array_WorkDataList.length; i++)
		{
			var workData = array_WorkDataList[i];
	
			//! カードの要素を作成
			var card = document.createElement("article"); // 要素を作成
			card.className = "card"; //クラス名をcardに設定
	
			//! カードのボディの要素を作成
			var body = document.createElement("div"); //要素を作成
			body.className = "card-body"; //クラス名をcard-bodyに設定
	
			//! 画像
			var thumbnail;
	
			if (workData.Thumbnail != "")
			{
				thumbnail = document.createElement("img"); // 要素を作成
				thumbnail.src = workData.Thumbnail;
				thumbnail.alt = workData.Title;
			}
			else
			{
				thumbnail = document.createElement("div"); // 要素を作成
				thumbnail.textContent = "画像を設定してください。（１６：９）";
			}
	
			thumbnail.className = "card-thumbnail";
			card.appendChild(thumbnail); //thumbnailをbodyの子供にする
	
			//! タイトル
			var title = document.createElement("h3"); // 要素を作成
			title.className = "card-title"; //クラス名をcard-titleに設定
			title.appendChild(document.createTextNode(workData.Title)); // workData.Titleの内容をtitleに追加
			body.appendChild(title); //titleをbodyの子供にする
	
			//! ジャンル
			var genre = document.createElement("span"); // 要素を作成
			genre.className = "tag"; //クラス名をtagに設定
			genre.appendChild(document.createTextNode(workData.Genre)); // workData.Genreの内容をgenreに追加
			body.appendChild(genre); //genreをbodyの子供にする
	
			//! 説明欄
			var description = document.createElement("p"); // 要素を作成
			description.className = "card-desc"; //クラス名をcard-descに設定
			description.appendChild(document.createTextNode(workData.Description)); // workData.Descriptionの内容をdescriptionに追加
			body.appendChild(description); //descriptionをbodyの子供にする
	
			//! TechNotes
			var techNotes = document.createElement("p"); // 要素を作成
			techNotes.className = "card-desc"; //クラス名をcard-descに設定
			techNotes.appendChild(document.createTextNode(workData.TechNotes)); // workData.TechNotesの内容をtechNotesに追加
			body.appendChild(techNotes); //techNotesをbodyの子供にする
	
			//! 使用ツール
			var tool_box = document.createElement("div");
			tool_box.className = "tag-box";
			body.appendChild(tool_box);
			// 見出し
			var tool_header = document.createElement("span");
			tool_header.className = "tag-header"; //クラス名をtagに設定
			tool_header.textContent = "使用ツール"; // 要素を作成
			tool_box.appendChild(tool_header); //periodをbodyの子供にする
			//中身
			var tools = document.createElement("div"); //要素を作成
			tools.className = "tags"; //クラス名をtagsに設定
			tool_box.appendChild(tools); //toolsをbodyの子供にする
	
			for (var ii = 0; ii < workData.Tools.length; ii++)
			{
				var tool = document.createElement("span"); // 要素を作成
				tool.className = "tag"; //クラス名をtagに設定
				tool.appendChild(document.createTextNode(workData.Tools[ii])); // workData.Toolsのii番目の内容をtoolに追加
				tools.appendChild(tool); //toolをtoolsの子供にする
			}
	
			//! 製作期間
			var period_box = document.createElement("div");
			period_box.className = "tag-box";
			body.appendChild(period_box);
			// 見出し
			var period_header = document.createElement("span");
			period_header.className = "tag-header"; //クラス名をtagに設定
			period_header.textContent = "製作期間"; // 要素を作成
			period_box.appendChild(period_header); //periodをbodyの子供にする
			//中身
			var period = document.createElement("span"); // 要素を作成
			period.className = "tag"; //クラス名をtagに設定
			period.appendChild(document.createTextNode(workData.Period)); // workData.Periodの内容をperiodに追加
			period_box.appendChild(period); //periodをbodyの子供にする
	
			//! 制作人数
			var teamSize_box = document.createElement("div");
			teamSize_box.className = "tag-box";
			body.appendChild(teamSize_box);
			// 見出し
			var teamSize_header = document.createElement("span");
			teamSize_header.className = "tag-header"; //クラス名をtagに設定
			teamSize_header.textContent = "製作人数"; // 要素を作成
			teamSize_box.appendChild(teamSize_header); //periodをbodyの子供にする
			//中身
			var teamSize = document.createElement("span"); // 要素を作成
			teamSize.className = "tag"; //クラス名をtagに設定
			teamSize.appendChild(document.createTextNode(workData.TeamSize)); // workData.TeamSizeの内容をteamSizeに追加
			teamSize_box.appendChild(teamSize); //teamSizeをbodyの子供にする
	
			//! 担当箇所
			var part_box = document.createElement("div");
			part_box.className = "tag-box";
			body.appendChild(part_box);
			// 見出し
			var part_header = document.createElement("span");
			part_header.className = "tag-header"; //クラス名をtagに設定
			part_header.textContent = "担当箇所"; // 要素を作成
			part_box.appendChild(part_header); //periodをbodyの子供にする
			//中身
			var parts = document.createElement("div"); //要素を作成
			parts.className = "tags"; //クラス名をtagsに設定
			part_box.appendChild(parts); //partsをbodyの子供にする
	
			for (var ii = 0; ii < workData.Part.length; ii++)
			{
				var part = document.createElement("span"); // 要素を作成
				part.className = "tag"; //クラス名をtagに設定
				part.appendChild(document.createTextNode(workData.Part)); // workData.Partの内容をpartに追加
				parts.appendChild(part); //partをbodyの子供にする
			}
	
			card.appendChild(body);
			div_WorkData.appendChild(card);
		}
		//! #endregion HTMLにデータを渡す処理
	}
)();