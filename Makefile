.PHONY: all frontend backend native model mongo run test reset clean help

PORT ?= 8090
URL  := http://127.0.0.1:$(PORT)
DEPS ?= $(HOME)/.ura/deps
LIB  := $(CURDIR)/native

all: frontend backend

help:
	@echo "make          build frontend and backend"
	@echo "make run      build, then serve $(URL)"
	@echo "docs          $(URL)/docs"
	@echo "make test     build, then ura tests"
	@echo "make reset    rebuild, then run"
	@echo "make clean    remove app and frontend build"

mongo:
	$(MAKE) -C $(DEPS)/mongo@0.0.1 native
	$(MAKE) -C $(DEPS)/mongo@0.0.1 server

model:
	mkdir -p models /tmp/ura-models
	@if [ ! -s /tmp/ura-models/model.gguf ]; then \
	  curl -L --fail -o /tmp/ura-models/model.gguf \
	    "https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct-GGUF/resolve/main/qwen2.5-0.5b-instruct-q4_k_m.gguf"; \
	fi
	ln -sfn /tmp/ura-models/model.gguf models/model.gguf

native: model mongo
	$(MAKE) -C $(DEPS)/sqlite@0.0.1 native
	$(MAKE) -C $(DEPS)/llama@0.0.1 native
	mkdir -p native
	cp -a $(DEPS)/mongo@0.0.1/native/. native/
	cp -a $(DEPS)/sqlite@0.0.1/native/. native/
	cp -a $(DEPS)/llama@0.0.1/native/. native/

frontend:
	cd frontend && npm install && npm run build

backend: native
	URA_LIBC=$(LIB) LD_LIBRARY_PATH=$(LIB):$$LD_LIBRARY_PATH ura backend/app.ura

run: all
	@echo "open  $(URL)"
	@echo "docs  $(URL)/docs"
	LD_LIBRARY_PATH=$(LIB):$$LD_LIBRARY_PATH ./app

test: all
	LD_LIBRARY_PATH=$(LIB):$$LD_LIBRARY_PATH ura tests
	LD_LIBRARY_PATH=$(LIB):$$LD_LIBRARY_PATH ./check

reset:
	$(MAKE) run

clean:
	rm -f app check
	rm -rf frontend/out frontend/.ura/main.js
