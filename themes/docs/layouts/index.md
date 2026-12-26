# {{ .Title | default .Site.Title }}
{{ with .Description }}
{{ . }}
{{ end }}
{{ with .RawContent }}{{ partial "markdown-body.txt" $ }}
{{ end -}}
{{- with .Pages }}
{{ range $p := . }}- [{{ $p.Title }}]({{ with partial "markdown-url.html" $p }}{{ . }}{{ else }}{{ $p.RelPermalink }}{{ end }})
{{ end -}}
{{- end -}}
