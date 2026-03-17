function ExecuteScript(strId)
{
  switch (strId)
  {
      case "6U0XCn1R33p":
        Script1();
        break;
  }
}

function Script1()
{
  var audio = document.getElementById('bgSongku');
audio.src="backsound.mp3";
audio.load();
audio.play();
audio.volume=0.5
}

